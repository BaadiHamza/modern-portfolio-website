const express = require('express');
const session = require('express-session');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const { readDB, writeDB, initDB, hasSupabase, supabaseUrl, supabaseSecretKey, supabaseBucket } = require('./data/db');

const app = express();
const PORT = process.env.PORT || 3000;
const PORTFOLIO_DATA_DIR = process.env.PORTFOLIO_DATA_DIR
  ? path.resolve(process.env.PORTFOLIO_DATA_DIR)
  : (hasSupabase && process.env.NODE_ENV === 'production' ? '/tmp/portfolio-ai-admin' : __dirname);

if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET doit être configuré en production.');
}
if (process.env.NODE_ENV === 'production' && !process.env.PORTFOLIO_DATA_DIR && !hasSupabase) {
  throw new Error('PORTFOLIO_DATA_DIR doit pointer vers un stockage persistant en production.');
}
if (process.env.NODE_ENV === 'production' && !hasSupabase && /^\/(tmp|var\/tmp)(\/|$)/.test(path.resolve(PORTFOLIO_DATA_DIR))) {
  console.warn('ATTENTION : PORTFOLIO_DATA_DIR pointe vers un dossier temporaire. Les ajouts seront perdus au redémarrage. Sur Render, montez un disque persistant sur /var/data et définissez PORTFOLIO_DATA_DIR=/var/data.');
}
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);

// Configuration des dossiers
const UPLOADS_DIR = process.env.PORTFOLIO_DATA_DIR
  ? path.join(PORTFOLIO_DATA_DIR, 'uploads')
  : path.join(__dirname, 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
const SEED_UPLOADS_DIR = path.join(__dirname, 'seed-uploads');
if (process.env.PORTFOLIO_DATA_DIR && fs.existsSync(SEED_UPLOADS_DIR)) {
  for (const filename of fs.readdirSync(SEED_UPLOADS_DIR)) {
    const source = path.join(SEED_UPLOADS_DIR, filename);
    const destination = path.join(UPLOADS_DIR, filename);
    if (fs.statSync(source).isFile() && !fs.existsSync(destination)) {
      fs.copyFileSync(source, destination);
    }
  }
}

// Configuration Multer pour les uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${base}-${uniqueSuffix}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // Limite 25 Mo
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.zip'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Format de fichier non supporté. Formats acceptés : PDF, DOC, DOCX, PNG, JPG, WEBP, ZIP'));
    }
  }
});

const loginAttempts = new Map();
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_FAILURES = 10;

function limitLoginAttempts(req, res, next) {
  const now = Date.now();
  if (loginAttempts.size > 5000) {
    for (const [address, record] of loginAttempts) {
      if (now >= record.resetAt) loginAttempts.delete(address);
    }
    if (loginAttempts.size > 5000) loginAttempts.delete(loginAttempts.keys().next().value);
  }
  const key = req.ip;
  let attempt = loginAttempts.get(key);
  if (!attempt || now >= attempt.resetAt) {
    attempt = { count: 0, resetAt: now + LOGIN_WINDOW_MS };
    loginAttempts.set(key, attempt);
  }
  if (attempt.count >= MAX_LOGIN_FAILURES) {
    res.set('Retry-After', String(Math.ceil((attempt.resetAt - now) / 1000)));
    return res.status(429).json({ error: 'Trop de tentatives. Réessayez dans 15 minutes.' });
  }
  req.loginAttemptKey = key;
  next();
}

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'local-development-session-secret-change-before-deploy',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 8 * 60 * 60 * 1000, // 8 heures
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  }
}));

// Fichiers statiques
app.use('/uploads', express.static(UPLOADS_DIR));
app.get('/uploads/:filename', async (req, res) => {
  if (!hasSupabase) return res.status(404).send('Fichier introuvable.');
  const objectPath = req.params.filename.split('/').map(encodeURIComponent).join('/');
  res.redirect(`${supabaseUrl}/storage/v1/object/public/${supabaseBucket}/${objectPath}`);
});

async function uploadPersistentFile(file) {
  if (!file || !hasSupabase) return true;
  try {
    const response = await fetch(`${supabaseUrl}/storage/v1/object/${supabaseBucket}/${encodeURIComponent(file.filename)}`, {
      method: 'POST',
      headers: {
        apikey: supabaseSecretKey,
        'Content-Type': file.mimetype || 'application/octet-stream',
        'x-upsert': 'true',
        'Cache-Control': '3600'
      },
      body: fs.readFileSync(file.path)
    });
    if (!response.ok) {
      console.error('Supabase Storage upload failed:', response.status, (await response.text()).slice(0, 300));
      return false;
    }
    return true;
  } catch (error) {
    console.error('Supabase Storage upload failed:', error.message);
    return false;
  }
}

async function deletePersistentFile(filename) {
  if (!filename || !hasSupabase) return true;
  try {
    const response = await fetch(`${supabaseUrl}/storage/v1/object/${supabaseBucket}`, {
      method: 'DELETE',
      headers: { apikey: supabaseSecretKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ prefixes: [filename] })
    });
    if (!response.ok && response.status !== 404) {
      console.error('Supabase Storage delete failed:', response.status, (await response.text()).slice(0, 300));
      return false;
    }
    return true;
  } catch (error) {
    console.error('Supabase Storage delete failed:', error.message);
    return false;
  }
}

async function ensureSeedUploadsInSupabase() {
  if (!hasSupabase || !fs.existsSync(SEED_UPLOADS_DIR)) return;
  for (const filename of fs.readdirSync(SEED_UPLOADS_DIR)) {
    const filePath = path.join(SEED_UPLOADS_DIR, filename);
    if (!fs.statSync(filePath).isFile()) continue;
    try {
      const remotePath = `${supabaseUrl}/storage/v1/object/public/${supabaseBucket}/${encodeURIComponent(filename)}`;
      const check = await fetch(remotePath, { method: 'HEAD' });
      if (check.ok) continue;
      const file = {
        filename,
        path: filePath,
        mimetype: filename.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'application/octet-stream'
      };
      if (!(await uploadPersistentFile(file))) throw new Error(`Impossible de transférer le fichier initial ${filename}.`);
    } catch (error) {
      throw new Error(`Initialisation Supabase Storage : ${error.message}`);
    }
  }
}

// Middleware d'authentification Admin
function requireAuth(req, res, next) {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  return res.status(401).json({ error: 'Accès non autorisé. Veuillez vous connecter.' });
}

app.get('/admin/index.html', (req, res) => {
  if (!req.session || !req.session.isAdmin) return res.redirect('/admin/login.html');
  res.sendFile(path.join(__dirname, 'public', 'admin', 'index.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// ROUTES PUBLIQUES
// ==========================================

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// 1. Obtenir toutes les données du portfolio
app.get('/api/portfolio', async (req, res) => {
  const db = readDB();
  const primaryCV = db.documents.find(d => d.isPrimaryCV) || db.documents.find(d => d.category === 'CV') || null;

  res.json({
    profile: db.profile,
    primaryCV: primaryCV ? {
      id: primaryCV.id,
      title: primaryCV.title,
      filename: primaryCV.filename,
      url: `/uploads/${primaryCV.filename}`,
      uploadDate: primaryCV.uploadDate,
      fileSize: primaryCV.fileSize
    } : null,
    projects: db.projects,
    certificates: db.certificates,
    experiences: db.experiences,
    education: db.education,
    documents: db.documents.map(d => ({
      id: d.id,
      title: d.title,
      category: d.category,
      filename: d.filename,
      url: `/uploads/${d.filename}`,
      fileSize: d.fileSize,
      uploadDate: d.uploadDate,
      description: d.description,
      isPrimaryCV: d.isPrimaryCV
    }))
  });
});

// 2. Téléchargement direct du CV
app.get('/api/cv', async (req, res) => {
  const db = readDB();
  const cvDoc = db.documents.find(d => d.isPrimaryCV) || db.documents.find(d => d.category === 'CV');
  if (cvDoc) {
    const filePath = path.join(UPLOADS_DIR, cvDoc.filename);
    if (fs.existsSync(filePath)) {
      return res.download(filePath, cvDoc.originalName || cvDoc.filename);
    }
    if (hasSupabase) {
      return res.redirect(`${supabaseUrl}/storage/v1/object/public/${supabaseBucket}/${encodeURIComponent(cvDoc.filename)}`);
    }
  }
  res.status(404).send('CV non disponible. Veuillez contacter l\'administrateur.');
});

// 3. Formulaire de contact public
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Nom, email et message requis.' });
  }

  const db = readDB();
  const newMsg = {
    id: 'msg-' + Date.now(),
    name,
    email,
    subject: subject || 'Nouveau message depuis le portfolio',
    message,
    date: new Date().toISOString().split('T')[0],
    read: false
  };

  db.messages.unshift(newMsg);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });

  res.json({ success: true, message: 'Votre message a bien été envoyé ! Merci.' });
});

// 4. Chatbot Assistant ("Chat with my assistant")
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ reply: 'Bonjour ! Comment puis-je vous aider ?' });

  const q = message.toLowerCase();
  const db = readDB();
  let reply = '';

  if (q.includes('cv') || q.includes('resume') || q.includes('curriculum')) {
    reply = `Vous pouvez télécharger directement le CV de Hamza Baadi via le bouton principal en haut ou en cliquant sur le lien : <a href="/api/cv" class="text-indigo-400 underline font-semibold" target="_blank">Télécharger mon CV</a>.`;
  } else if (q.includes('projet') || q.includes('project') || q.includes('travaux')) {
    const pNames = db.projects.map(p => `• <b>${p.title}</b> (${p.category})`).join('<br>');
    reply = `Hamza a réalisé plusieurs projets majeurs en Intelligence Artificielle et Full Stack :<br><br>${pNames}<br><br>Vous pouvez les explorer dans la section Projets !`;
  } else if (q.includes('contact') || q.includes('email') || q.includes('joindre') || q.includes('téléphone')) {
    reply = `Vous pouvez contacter Hamza directement par email à : <a href="mailto:${db.profile.email}" class="text-indigo-400 underline">${db.profile.email}</a> ou via le formulaire de contact en bas de page.`;
  } else if (q.includes('competence') || q.includes('skill') || q.includes('techno') || q.includes('stack')) {
    reply = `Ses compétences clés incluent : <b>Python, NLP (LLM, RAG, Transformers, TF-IDF), Computer Vision (YOLO, OpenCV), PyTorch, Full Stack (Node.js, FastAPI, Streamlit, Tailwind)</b> et les pratiques MLOps.`;
  } else if (q.includes('nlp') || q.includes('sentiment') || q.includes('imdb')) {
    reply = `Hamza a notamment conçu un système complet de classification de sentiments NLP (LinearSVC & TF-IDF, 89.1% d'accuracy) sur 50 000 critiques IMDb avec interface Streamlit. Le projet est disponible sur GitHub !`;
  } else if (q.includes('certificat') || q.includes('diplome')) {
    reply = `Hamza possède plusieurs certifications réputées en Deep Learning, NLP et MLOps (DeepLearning.AI / Coursera). Consultez la section <b>Certificats</b> pour télécharger les justificatifs officiels.`;
  } else {
    reply = `Bonjour ! Je suis l'assistant virtuel de <b>Hamza Baadi</b>, Ingénieur en Intelligence Artificielle. N'hésitez pas à me poser des questions sur son <b>CV</b>, ses <b>projets NLP / Vision</b>, ses <b>certifications</b> ou comment le <b>contacter</b> !`;
  }

  res.json({ reply });
});

// ==========================================
// ROUTES AUTHENTIFICATION ADMIN
// ==========================================

// Connexion
app.post('/api/auth/login', limitLoginAttempts, async (req, res) => {
  const { username, password } = req.body;
  const db = readDB();

  if (typeof username === 'string' && typeof password === 'string' && username === db.admin.username && bcrypt.compareSync(password, db.admin.passwordHash)) {
    loginAttempts.delete(req.loginAttemptKey);
    return req.session.regenerate(err => {
      if (err) return res.status(500).json({ error: 'Impossible de créer la session.' });
      req.session.isAdmin = true;
      req.session.username = username;
      req.session.save(saveErr => {
        if (saveErr) return res.status(500).json({ error: 'Impossible d’enregistrer la session.' });
        res.json({ success: true, message: 'Connexion réussie.' });
      });
    });
  }

  const attempt = loginAttempts.get(req.loginAttemptKey);
  if (attempt) attempt.count += 1;
  res.status(401).json({ error: 'Identifiant ou mot de passe incorrect.' });
});

// Vérifier l'état de la session
app.get('/api/auth/check', async (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.json({ authenticated: true, username: req.session.username });
  }
  res.json({ authenticated: false });
});

// Déconnexion
app.post('/api/auth/logout', async (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ error: 'Erreur lors de la déconnexion.' });
    res.json({ success: true, message: 'Déconnexion réussie.' });
  });
});

// Changement de mot de passe admin
app.post('/api/auth/change-password', requireAuth, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword || newPassword.length < 12) {
    return res.status(400).json({ error: 'Le nouveau mot de passe doit comporter au moins 12 caractères.' });
  }

  const db = readDB();
  if (!bcrypt.compareSync(currentPassword, db.admin.passwordHash)) {
    return res.status(400).json({ error: 'Mot de passe actuel incorrect.' });
  }

  db.admin.passwordHash = bcrypt.hashSync(newPassword, 10);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, message: 'Mot de passe mis à jour avec succès.' });
});

// ==========================================
// ROUTES D'ADMINISTRATION (PROTÉGÉES)
// ==========================================

// 1. Vue d'ensemble / Stats
app.get('/api/admin/overview', requireAuth, async (req, res) => {
  const db = readDB();
  const unreadCount = db.messages.filter(m => !m.read).length;
  res.json({
    projectsCount: db.projects.length,
    documentsCount: db.documents.length,
    certificatesCount: db.certificates.length,
    unreadMessagesCount: unreadCount,
    totalMessagesCount: db.messages.length,
    primaryCV: db.documents.find(d => d.isPrimaryCV) || null
  });
});

// 2. Mise à jour du profil
app.put('/api/admin/profile', requireAuth, async (req, res) => {
  const db = readDB();
  db.profile = { ...db.profile, ...req.body };
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, profile: db.profile });
});

app.post('/api/admin/profile/photo', requireAuth, upload.single('photo'), async (req, res) => {
  if (!req.file || !req.file.mimetype.startsWith('image/')) {
    return res.status(400).json({ error: 'Veuillez sélectionner une image valide.' });
  }
  if (!(await uploadPersistentFile(req.file))) {
    return res.status(502).json({ error: 'La photo n’a pas pu être envoyée vers Supabase Storage.' });
  }
  const db = readDB();
  db.profile.photoUrl = `/uploads/${req.file.filename}`;
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, photoUrl: db.profile.photoUrl });
});

// 3. Gestion des documents (Upload CV, Certificat, Rapport, etc.)
app.post('/api/admin/documents', requireAuth, upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Veuillez sélectionner un fichier à uploader.' });
  }
  if (!(await uploadPersistentFile(req.file))) {
    return res.status(502).json({ error: 'Le document n’a pas pu être envoyé vers Supabase Storage.' });
  }

  const { title, category, description, isPrimaryCV } = req.body;
  const db = readDB();

  const formattedSize = req.file.size > 1024 * 1024
    ? (req.file.size / (1024 * 1024)).toFixed(1) + ' MB'
    : Math.round(req.file.size / 1024) + ' KB';

  const shouldBePrimary = isPrimaryCV === 'true' || isPrimaryCV === true || category === 'CV';

  if (shouldBePrimary) {
    // Retirer le badge CV principal des autres
    db.documents.forEach(d => { d.isPrimaryCV = false; });
  }

  const newDoc = {
    id: 'doc-' + Date.now(),
    title: title || req.file.originalname,
    category: category || 'Autre',
    filename: req.file.filename,
    originalName: req.file.originalname,
    fileSize: formattedSize,
    mimeType: req.file.mimetype,
    uploadDate: new Date().toISOString().split('T')[0],
    isPrimaryCV: shouldBePrimary,
    description: description || ''
  };

  db.documents.unshift(newDoc);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });

  res.json({ success: true, document: newDoc });
});

app.put('/api/admin/documents/:id', requireAuth, async (req, res) => {
  const db = readDB();
  const doc = db.documents.find(d => d.id === req.params.id);
  if (!doc) return res.status(404).json({ error: 'Document introuvable.' });
  const { title, category, description } = req.body;
  Object.assign(doc, {
    title: title ?? doc.title,
    category: category ?? doc.category,
    description: description ?? doc.description
  });
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, document: doc });
});

// Définir un document comme CV principal
app.post('/api/admin/documents/:id/set-primary', requireAuth, async (req, res) => {
  const db = readDB();
  const doc = db.documents.find(d => d.id === req.params.id);
  if (!doc) return res.status(404).json({ error: 'Document introuvable.' });

  db.documents.forEach(d => { d.isPrimaryCV = false; });
  doc.isPrimaryCV = true;
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });

  res.json({ success: true, message: 'Ce document est désormais le CV principal actif.' });
});

// Supprimer un document
app.delete('/api/admin/documents/:id', requireAuth, async (req, res) => {
  const db = readDB();
  const idx = db.documents.findIndex(d => d.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Document introuvable.' });

  const doc = db.documents[idx];
  if (!(await deletePersistentFile(doc.filename))) {
    return res.status(502).json({ error: 'Le document n’a pas pu être supprimé de Supabase Storage.' });
  }
  const filePath = path.join(UPLOADS_DIR, doc.filename);
  if (fs.existsSync(filePath)) {
    try { fs.unlinkSync(filePath); } catch (e) { console.error('Erreur suppression fichier:', e); }
  }

  db.documents.splice(idx, 1);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });

  res.json({ success: true, message: 'Document supprimé.' });
});

// 4. Gestion des Projets
app.post('/api/admin/projects', requireAuth, upload.single('imageFile'), async (req, res) => {
  const { title, category, description, tags, githubUrl, demoUrl, documentId, featured } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: 'Titre et description requis.' });
  }

  const db = readDB();
  if (req.file && !(await uploadPersistentFile(req.file))) {
    return res.status(502).json({ error: 'L’image n’a pas pu être envoyée vers Supabase Storage.' });
  }
  let imageUrl = req.body.imageUrl || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80';
  if (req.file) {
    imageUrl = `/uploads/${req.file.filename}`;
  }

  const parsedTags = typeof tags === 'string'
    ? tags.split(',').map(t => t.trim()).filter(Boolean)
    : (tags || []);

  const newProject = {
    id: 'proj-' + Date.now(),
    title,
    category: category || 'IA & Data',
    description,
    tags: parsedTags,
    image: imageUrl,
    githubUrl: githubUrl || '',
    demoUrl: demoUrl || '',
    documentId: documentId || '',
    featured: featured === 'true' || featured === true
  };

  db.projects.unshift(newProject);
  if (!(await writeDB(db))) {
    return res.status(500).json({ error: 'Impossible d’enregistrer le projet. Vérifiez les droits d’écriture du stockage.' });
  }

  res.json({ success: true, project: newProject });
});

app.put('/api/admin/projects/:id', requireAuth, upload.single('imageFile'), async (req, res) => {
  const db = readDB();
  const project = db.projects.find(p => p.id === req.params.id);
  if (!project) return res.status(404).json({ error: 'Projet introuvable.' });
  if (req.file && !(await uploadPersistentFile(req.file))) {
    return res.status(502).json({ error: 'L’image n’a pas pu être envoyée vers Supabase Storage.' });
  }
  const { title, category, description, tags, githubUrl, demoUrl, documentId, imageUrl } = req.body;
  Object.assign(project, {
    title: title ?? project.title,
    category: category ?? project.category,
    description: description ?? project.description,
    tags: typeof tags === 'string' ? tags.split(',').map(t => t.trim()).filter(Boolean) : (tags ?? project.tags),
    githubUrl: githubUrl ?? project.githubUrl,
    demoUrl: demoUrl ?? project.demoUrl,
    documentId: documentId ?? project.documentId,
    image: req.file ? `/uploads/${req.file.filename}` : (imageUrl ?? project.image)
  });
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, project });
});

app.delete('/api/admin/projects/:id', requireAuth, async (req, res) => {
  const db = readDB();
  const idx = db.projects.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Projet introuvable.' });

  const projectImage = db.projects[idx].image;
  if (hasSupabase && projectImage?.startsWith('/uploads/')) {
    if (!(await deletePersistentFile(projectImage.slice('/uploads/'.length)))) {
      return res.status(502).json({ error: 'L’image n’a pas pu être supprimée de Supabase Storage.' });
    }
  }
  db.projects.splice(idx, 1);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, message: 'Projet supprimé.' });
});

// 5. Gestion des Certificats
app.post('/api/admin/certificates', requireAuth, upload.single('certFile'), async (req, res) => {
  const { title, issuer, date, credentialUrl, skills } = req.body;
  if (!title || !issuer) return res.status(400).json({ error: 'Titre et émetteur requis.' });

  const db = readDB();
  if (req.file && !(await uploadPersistentFile(req.file))) {
    return res.status(502).json({ error: 'Le certificat n’a pas pu être envoyé vers Supabase Storage.' });
  }
  let documentId = req.body.documentId || '';

  // Si un fichier est téléversé avec le certificat
  if (req.file) {
    const formattedSize = req.file.size > 1024 * 1024
      ? (req.file.size / (1024 * 1024)).toFixed(1) + ' MB'
      : Math.round(req.file.size / 1024) + ' KB';

    const newDoc = {
      id: 'doc-' + Date.now(),
      title: `Certificat - ${title}`,
      category: 'Certificat',
      filename: req.file.filename,
      originalName: req.file.originalname,
      fileSize: formattedSize,
      mimeType: req.file.mimetype,
      uploadDate: new Date().toISOString().split('T')[0],
      isPrimaryCV: false,
      description: `Certificat délivré par ${issuer}`
    };
    db.documents.unshift(newDoc);
    documentId = newDoc.id;
  }

  const parsedSkills = typeof skills === 'string'
    ? skills.split(',').map(s => s.trim()).filter(Boolean)
    : (skills || []);

  const newCert = {
    id: 'cert-' + Date.now(),
    title,
    issuer,
    date: date || '2025',
    credentialUrl: credentialUrl || '',
    documentId,
    skills: parsedSkills
  };

  db.certificates.unshift(newCert);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });

  res.json({ success: true, certificate: newCert });
});

app.put('/api/admin/certificates/:id', requireAuth, upload.single('certFile'), async (req, res) => {
  const db = readDB();
  const cert = db.certificates.find(c => c.id === req.params.id);
  if (!cert) return res.status(404).json({ error: 'Certificat introuvable.' });
  if (req.file && !(await uploadPersistentFile(req.file))) {
    return res.status(502).json({ error: 'Le certificat n’a pas pu être envoyé vers Supabase Storage.' });
  }
  const { title, issuer, date, credentialUrl, skills } = req.body;
  Object.assign(cert, {
    title: title ?? cert.title,
    issuer: issuer ?? cert.issuer,
    date: date ?? cert.date,
    credentialUrl: credentialUrl ?? cert.credentialUrl,
    skills: typeof skills === 'string' ? skills.split(',').map(s => s.trim()).filter(Boolean) : (skills ?? cert.skills)
  });
  if (req.file) {
    const formattedSize = req.file.size > 1024 * 1024 ? (req.file.size / (1024 * 1024)).toFixed(1) + ' MB' : Math.round(req.file.size / 1024) + ' KB';
    const doc = { id: 'doc-' + Date.now(), title: `Certificat - ${cert.title}`, category: 'Certificat', filename: req.file.filename, originalName: req.file.originalname, fileSize: formattedSize, mimeType: req.file.mimetype, uploadDate: new Date().toISOString().split('T')[0], isPrimaryCV: false, description: `Certificat délivré par ${cert.issuer}` };
    db.documents.unshift(doc);
    cert.documentId = doc.id;
  }
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, certificate: cert });
});

app.delete('/api/admin/certificates/:id', requireAuth, async (req, res) => {
  const db = readDB();
  const idx = db.certificates.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Certificat introuvable.' });

  db.certificates.splice(idx, 1);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, message: 'Certificat supprimé.' });
});

// 6. Gestion Expérience & Éducation
app.post('/api/admin/experiences', requireAuth, async (req, res) => {
  const { role, company, location, period, description, highlights } = req.body;
  const db = readDB();
  const parsedHl = typeof highlights === 'string'
    ? highlights.split('\n').map(h => h.trim()).filter(Boolean)
    : (highlights || []);

  const newExp = {
    id: 'exp-' + Date.now(),
    role, company, location: location || 'Maroc',
    period, description, highlights: parsedHl
  };
  db.experiences.unshift(newExp);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, experience: newExp });
});

app.put('/api/admin/experiences/:id', requireAuth, async (req, res) => {
  const db = readDB();
  const item = db.experiences.find(e => e.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Expérience introuvable.' });
  Object.assign(item, req.body);
  if (typeof item.highlights === 'string') item.highlights = item.highlights.split('\n').map(h => h.trim()).filter(Boolean);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, experience: item });
});

app.delete('/api/admin/experiences/:id', requireAuth, async (req, res) => {
  const db = readDB();
  db.experiences = db.experiences.filter(e => e.id !== req.params.id);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, message: 'Expérience supprimée.' });
});

app.post('/api/admin/education', requireAuth, async (req, res) => {
  const { degree, institution, period, description } = req.body;
  const db = readDB();
  const newEdu = {
    id: 'edu-' + Date.now(),
    degree, institution, period, description
  };
  db.education.unshift(newEdu);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, education: newEdu });
});

app.put('/api/admin/education/:id', requireAuth, async (req, res) => {
  const db = readDB();
  const item = db.education.find(e => e.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Formation introuvable.' });
  Object.assign(item, req.body);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, education: item });
});

app.delete('/api/admin/education/:id', requireAuth, async (req, res) => {
  const db = readDB();
  db.education = db.education.filter(e => e.id !== req.params.id);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, message: 'Formation supprimée.' });
});

// 7. Messages
app.get('/api/admin/messages', requireAuth, async (req, res) => {
  const db = readDB();
  res.json({ messages: db.messages });
});

app.post('/api/admin/messages/:id/mark-read', requireAuth, async (req, res) => {
  const db = readDB();
  const msg = db.messages.find(m => m.id === req.params.id);
  if (msg) msg.read = true;
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true });
});

app.delete('/api/admin/messages/:id', requireAuth, async (req, res) => {
  const db = readDB();
  db.messages = db.messages.filter(m => m.id !== req.params.id);
  if (!(await writeDB(db))) return res.status(500).json({ error: 'Impossible d’enregistrer les données dans Supabase.' });
  res.json({ success: true, message: 'Message supprimé.' });
});

// Démarrage du serveur après l'initialisation de la base distante.
async function startServer() {
  await initDB();
  await ensureSeedUploadsInSupabase();
  app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 Portfolio IA avec Back-office Admin démarré !`);
  console.log(`🌐 Portfolio public : http://localhost:${PORT}`);
  console.log(`🔒 Espace Admin    : http://localhost:${PORT}/admin/login.html`);
  if (process.env.NODE_ENV !== 'production') console.log('👤 Identifiants locaux par défaut : admin / admin123');
  console.log(`====================================================`);
  });
}

startServer().catch(error => {
  console.error('Impossible de démarrer le serveur :', error.message);
  process.exit(1);
});
