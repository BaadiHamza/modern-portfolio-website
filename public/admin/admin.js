// Admin Dashboard JavaScript

let adminData = {
  portfolio: null,
  overview: null,
  messages: []
};

const adminEnglish = {
  "Vue d'ensemble": 'Overview',
  'Documents & CV': 'Documents & Resume',
  'Projets': 'Projects',
  'Certifications': 'Certifications',
  'Parcours (Exp/Edu)': 'Experience & Education',
  'Profil & Bio': 'Profile & Bio',
  'Messages reçus': 'Received Messages',
  'Sécurité': 'Security',
  'Voir le Portfolio public': 'View Public Portfolio',
  'Déconnexion': 'Log out',
  'Gestion de documents, projets & profil': 'Manage documents, projects & profile',
  'Tableau de bord': 'Dashboard',
  "Aperçu rapide de l'activité et des ressources du portfolio": 'Quick overview of portfolio activity and resources',
  'Documents & Fichiers': 'Documents & Files',
  'Projets en ligne': 'Published Projects',
  'Messages non lus': 'Unread Messages',
  'CV Principal en ligne': 'Current Resume Online',
  'Chargement...': 'Loading...',
  'Accessible via le bouton "Download my CV"': 'Available from the "Download my CV" button',
  'Remplacer le CV': 'Replace Resume',
  'Gestionnaire de Documents': 'Document Manager',
  'Ajoutez votre CV, rapports, attestations et certificats téléchargeables': 'Add your resume, reports, references, and certificates for download',
  'Téléverser un nouveau document (PDF, DOCX, Image)': 'Upload a New Document (PDF, DOCX, Image)',
  'Glissez-déposez votre document ici, ou': 'Drag and drop your document here, or',
  'parcourez': 'browse',
  'Formats supportés : PDF, DOC, DOCX, PNG, JPG (jusqu\'à 25 Mo)': 'Supported formats: PDF, DOC, DOCX, PNG, JPG (up to 25 MB)',
  'Titre du document': 'Document Title',
  'Curriculum Vitae (CV)': 'Resume (CV)',
  'Certificat / Diplôme': 'Certificate / Degree',
  'Rapport de Projet / Thèse': 'Project Report / Thesis',
  'Attestation / Recommandation': 'Reference / Recommendation',
  'Autre document': 'Other Document',
  'Description (facultative)': 'Description (optional)',
  'Définir ce document comme le': 'Set this document as the',
  'CV Principal Actif': 'Current Primary Resume',
  '(celui téléchargé depuis le bouton "Download my CV")': '(the one downloaded from the "Download my CV" button)',
  'Documents enregistrés sur le serveur': 'Documents saved on the server',
  'Gestion des Certifications': 'Certificate Management',
  'Ajoutez vos diplômes et certificats officiels avec justificatifs PDF': 'Add degrees and official certificates with PDF proof',
  'Ajouter un certificat': 'Add Certificate',
  'Nom de la certification': 'Certificate Name',
  'Organisme émetteur': 'Issuing Organization',
  'Année d’obtention': 'Year Earned',
  'Compétences validées': 'Verified Skills',
  'Justificatif PDF (Optionnel)': 'PDF Proof (Optional)',
  'Enregistrer le certificat': 'Save Certificate',
  'Profil & Informations Publiques': 'Profile & Public Information',
  'Mettez à jour le titre, votre bio et les statistiques affichées sur le portfolio': 'Update your headline, bio, and the statistics shown on the portfolio',
  'Nom complet': 'Full Name',
  'Badge Hero (en haut)': 'Hero Badge (top)',
  'Titre principal (Headline)': 'Main Headline',
  'Sous-titre (Subheadline)': 'Subtitle',
  'Bio / À propos': 'Bio / About',
  'Lieu': 'Location',
  'Photo du profil (depuis votre ordinateur)': 'Profile Photo (from your computer)',
  'Années d’expérience': 'Years of Experience',
  'Nombre de projets': 'Number of Projects',
  'Nombre de certificats': 'Number of Certificates',
  'Score affiché': 'Displayed Score',
  'Disponible pour de nouvelles opportunités': 'Available for New Opportunities',
  'Tags de compétences (séparés par des virgules)': 'Skill Tags (comma-separated)',
  'Email de contact': 'Contact Email',
  'Enregistrer les modifications': 'Save Changes',
  'Boîte de réception': 'Inbox',
  'Messages envoyés par les visiteurs depuis le formulaire de contact': 'Messages sent by visitors through the contact form',
  'ex. Classification NLP Sentiments IMDb': 'e.g. IMDb Sentiment Classification',
  'NLP & LLM / Computer Vision / Full Stack': 'NLP & LLM / Computer Vision / Full Stack',
  'Objectifs, architecture et résultats clés...': 'Goals, architecture, and key results...',
  'Python, Scikit-Learn, Streamlit, TF-IDF': 'Python, Scikit-Learn, Streamlit, TF-IDF',
  'http://... ou #': 'http://... or #',
  'Courte description pour les recruteurs...': 'Short description for recruiters...',
  'Transformers, PyTorch, CNN': 'Transformers, PyTorch, CNN',
  'ex. CV Hamza Baadi 2026': 'e.g. Hamza Baadi Resume 2026',
  'ex. Deep Learning Specialization': 'e.g. Deep Learning Specialization',
  'ex. Coursera / DeepLearning.AI': 'e.g. Coursera / DeepLearning.AI',
  '2025': '2025',
  'Ajouter un nouveau projet': 'Add a New Project',
  'Titre du projet': 'Project Title',
  'Catégorie': 'Category',
  'Description détaillée': 'Detailed Description',
  'Technologies (séparées par des virgules)': 'Technologies (comma-separated)',
  "Image d'illustration (Fichier ou URL)": 'Project Image (File or URL)',
  'Lien GitHub': 'GitHub Link',
  'Lien Démo / Déploiement': 'Demo / Deployment Link',
  'Document rattaché (Rapport PDF)': 'Attached Document (PDF Report)',
  '-- Aucun document rattaché --': '-- No document attached --',
  'Ajouter le projet': 'Add Project',
  'Gestion des Projets': 'Project Management',
  'Ajoutez de nouvelles réalisations, images, liens GitHub et documents rattachés': 'Add projects, images, GitHub links, and attached documents',
  'Ajouter une Expérience': 'Add Experience',
  'Ajouter une Formation': 'Add Education',
  'Intitulé du poste (ex. Ingénieur IA)': 'Job title (e.g. AI Engineer)',
  'Entreprise / Organisation': 'Company / Organization',
  'Période (ex. 2024 - 2025)': 'Period (e.g. 2024 - 2025)',
  'Description générale des responsabilités...': 'General description of responsibilities...',
  'Ajouter Expérience': 'Add Experience',
  'Diplôme (ex. Ingénieur en IA)': 'Degree (e.g. AI Engineering)',
  'Établissement / Université': 'Institution / University',
  'Période (ex. 2021 - 2026)': 'Period (e.g. 2021 - 2026)',
  'Détails du cursus...': 'Program details...',
  'Ajouter Formation': 'Add Education',
  'Parcours : Expériences & Formations': 'Experience & Education',
  'Certificat enregistré avec succès !': 'Certificate saved successfully!',
  'Téléverser le document': 'Upload Document',
  'Ajouter un certificat': 'Add a Certificate',
  'Ajouter un nouveau certificat': 'Add a New Certificate',
  'Profil mis à jour !': 'Profile updated!',
  'Mot de passe changé avec succès !': 'Password changed successfully!',
  'Mot de passe actuel': 'Current Password',
  'Nouveau mot de passe': 'New Password',
  'Mettre à jour le mot de passe': 'Update Password',
  "Sécurité du compte Admin": 'Admin Account Security',
  "Modifiez votre mot de passe d'administration": 'Change your admin password',
  'Aperçu': 'Overview',
  'Modifier le projet': 'Edit Project',
  'Modifier le certificat': 'Edit Certificate',
  'Modifier le profil': 'Edit Profile',
  'Modifier': 'Edit',
  'Supprimer': 'Delete',
  'Enregistrer': 'Save',
  'Annuler': 'Cancel',
  'Projet ajouté avec succès !': 'Project added successfully!',
  'Erreur ajout projet': 'Error adding project',
  'Erreur réseau lors de l’ajout du projet': 'Network error while adding the project',
  'Formation ajoutée': 'Education added',
  'Expérience enregistrée avec succès.': 'Experience saved successfully.',
  'Ajouter une certification': 'Add a Certification',
  'Aucun message reçu pour le moment.': 'No messages received yet.',
  'Connecté : admin': 'Signed in: admin',
  'Serveur local actif': 'Local server active',
  'Au moins 12 caractères': 'At least 12 characters',
  'Changer le thème': 'Change theme'
};

function translateAdminUI(language) {
  document.documentElement.lang = language;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.codexFrenchText) node.codexFrenchText = node.nodeValue;
    const source = node.codexFrenchText.trim();
    if (!source) continue;
    const translated = language === 'en' ? adminEnglish[source] : source;
    if (translated) node.nodeValue = node.codexFrenchText.replace(source, translated);
  }

  document.querySelectorAll('input[placeholder], textarea[placeholder], [title]').forEach(el => {
    ['placeholder', 'title'].forEach(attribute => {
      if (!el.hasAttribute(attribute)) return;
      const sourceKey = `codex${attribute}`;
      if (!el.dataset[sourceKey]) el.dataset[sourceKey] = el.getAttribute(attribute);
      const source = el.dataset[sourceKey];
      const translated = language === 'en' ? adminEnglish[source] : source;
      if (translated) el.setAttribute(attribute, translated);
    });
  });
}

function initAdminPreferences() {
  const root = document.documentElement;
  const themeButton = document.getElementById('admin-theme-toggle');
  const applyTheme = () => {
    const dark = localStorage.getItem('theme') !== 'light';
    root.classList.toggle('dark', dark);
    if (themeButton) themeButton.innerHTML = `<i class="fa-solid ${dark ? 'fa-sun' : 'fa-moon'}"></i>`;
  };
  applyTheme();
  themeButton?.addEventListener('click', () => {
    localStorage.setItem('theme', root.classList.contains('dark') ? 'light' : 'dark');
    applyTheme();
  });
  window.addEventListener('storage', event => {
    if (event.key === 'theme') applyTheme();
  });

  const applyLanguage = language => {
    const selected = ['fr', 'en'].includes(language) ? language : 'fr';
    localStorage.setItem('language', selected);
    translateAdminUI(selected);
    document.getElementById('admin-lang-fr')?.classList.toggle('bg-blue-600', selected === 'fr');
    document.getElementById('admin-lang-fr')?.classList.toggle('text-white', selected === 'fr');
    document.getElementById('admin-lang-en')?.classList.toggle('bg-blue-600', selected === 'en');
    document.getElementById('admin-lang-en')?.classList.toggle('text-white', selected === 'en');
  };
  document.getElementById('admin-lang-fr')?.addEventListener('click', () => applyLanguage('fr'));
  document.getElementById('admin-lang-en')?.addEventListener('click', () => applyLanguage('en'));
  applyLanguage(localStorage.getItem('language') || 'fr');
  window.addEventListener('storage', event => {
    if (event.key === 'language' && event.newValue) applyLanguage(event.newValue);
  });

  const observer = new MutationObserver(records => {
    if (localStorage.getItem('language') !== 'en') return;
    records.forEach(record => record.addedNodes.forEach(added => {
      if (added.nodeType === Node.TEXT_NODE) {
        if (!added.codexFrenchText) added.codexFrenchText = added.nodeValue;
        const source = added.codexFrenchText.trim();
        if (adminEnglish[source]) added.nodeValue = added.codexFrenchText.replace(source, adminEnglish[source]);
      } else if (added.nodeType === Node.ELEMENT_NODE) {
        translateAdminUI('en');
      }
    }));
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

document.addEventListener('DOMContentLoaded', async () => {
  initAdminPreferences();
  const isAuth = await checkAuth();
  if (!isAuth) return;

  setupNavigation();
  setupDropZone();
  setupForms();
  await refreshAdminData();
});

// 1. Vérification d'authentification
async function checkAuth() {
  try {
    const res = await fetch('/api/auth/check');
    const data = await res.json();
    if (!data.authenticated) {
      window.location.href = '/admin/login.html';
      return false;
    }
    return true;
  } catch (e) {
    window.location.href = '/admin/login.html';
    return false;
  }
}

// 2. Déconnexion
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login.html';
  });
}

// 3. Navigation par onglets
function setupNavigation() {
  const navBtns = document.querySelectorAll('.admin-nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId);
    });
  });
}

window.switchTab = function(tabId) {
  document.querySelectorAll('.admin-nav-btn').forEach(b => {
    b.classList.remove('active', 'bg-indigo-600/20', 'text-indigo-400');
    if (b.getAttribute('data-tab') === tabId) {
      b.classList.add('active', 'bg-indigo-600/20', 'text-indigo-400');
    }
  });

  document.querySelectorAll('.admin-tab-content').forEach(c => {
    c.classList.add('hidden');
  });

  const activeTab = document.getElementById(tabId);
  if (activeTab) activeTab.classList.remove('hidden');
};

// 4. Rafraîchissement des données
async function refreshAdminData() {
  try {
    const [pRes, oRes, mRes] = await Promise.all([
      fetch('/api/portfolio'),
      fetch('/api/admin/overview'),
      fetch('/api/admin/messages')
    ]);

    adminData.portfolio = await pRes.json();
    adminData.overview = await oRes.json();
    const msgData = await mRes.json();
    adminData.messages = msgData.messages || [];

    renderOverview();
    renderDocuments();
    renderProjects();
    renderCertificates();
    renderTimeline();
    renderProfileForm();
    renderMessages();
  } catch (err) {
    console.error('Erreur rafraîchissement admin:', err);
  }
}

// 5. Rendu Vue d'ensemble (Overview)
function renderOverview() {
  const ov = adminData.overview;
  if (!ov) return;

  document.getElementById('ov-docs').textContent = ov.documentsCount || 0;
  document.getElementById('ov-projects').textContent = ov.projectsCount || 0;
  document.getElementById('ov-certs').textContent = ov.certificatesCount || 0;
  document.getElementById('ov-msgs').textContent = ov.unreadMessagesCount || 0;

  document.getElementById('badge-docs-count').textContent = ov.documentsCount || 0;
  document.getElementById('badge-projects-count').textContent = ov.projectsCount || 0;

  const unreadBadge = document.getElementById('badge-unread-msgs');
  if (ov.unreadMessagesCount > 0) {
    unreadBadge.textContent = ov.unreadMessagesCount;
    unreadBadge.classList.remove('hidden');
  } else {
    unreadBadge.classList.add('hidden');
  }

  // Primary CV Card
  const pCV = ov.primaryCV;
  if (pCV) {
    document.getElementById('ov-primary-cv-title').textContent = `${pCV.title} (${pCV.fileSize || 'PDF'})`;
    document.getElementById('ov-primary-cv-details').textContent = `Dernière mise à jour : ${pCV.uploadDate || 'Récemment'} • Fichier : ${pCV.filename}`;
  } else {
    document.getElementById('ov-primary-cv-title').textContent = 'Aucun CV principal défini';
    document.getElementById('ov-primary-cv-details').textContent = 'Veuillez téléverser votre CV dans l\'onglet Documents';
  }
}

// 6. Rendu des Documents & CV
function renderDocuments() {
  const container = document.getElementById('admin-docs-table');
  const projectDocSelect = document.getElementById('project-doc-select');
  if (!container || !adminData.portfolio?.documents) return;

  const docs = adminData.portfolio.documents;

  // Populate project doc dropdown
  if (projectDocSelect) {
    projectDocSelect.innerHTML = '<option value="">-- Aucun document rattaché --</option>' +
      docs.map(d => `<option value="${d.id}">${d.title} (${d.category})</option>`).join('');
  }

  if (docs.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-slate-400 text-xs">
        Aucun document enregistré. Utilisez le formulaire ci-dessus pour ajouter votre premier document.
      </div>
    `;
    return;
  }

  container.innerHTML = docs.map(d => {
    const isCV = d.isPrimaryCV || d.category === 'CV';
    return `
      <div class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/50 transition">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-lg shrink-0">
            <i class="fa-solid fa-file-pdf text-red-400"></i>
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h5 class="text-sm font-bold text-white">${d.title}</h5>
              ${isCV ? `
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-700">
                  CV ACTIF EN LIGNE
                </span>
              ` : `
                <span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-400">
                  ${d.category}
                </span>
              `}
            </div>
            <div class="text-[11px] text-slate-400 mt-1 flex items-center gap-2">
              <span>Fichier : <code class="text-slate-300">${d.filename}</code></span>
              <span>•</span>
              <span>Taille : ${d.fileSize || 'N/A'}</span>
              <span>•</span>
              <span>Date : ${d.uploadDate || 'N/A'}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
          ${!d.isPrimaryCV ? `
            <button onclick="setPrimaryCV('${d.id}')" class="px-3 py-1.5 rounded-lg bg-indigo-950 border border-indigo-800 text-indigo-300 hover:bg-indigo-900 text-xs font-semibold flex items-center gap-1 transition">
              <i class="fa-solid fa-star text-[10px]"></i>
              <span>Définir comme CV principal</span>
            </button>
          ` : ''}

          <a href="${d.url}" target="_blank" class="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs transition" title="Télécharger">
            <i class="fa-solid fa-download"></i>
          </a>

          <button onclick="editItem('document','${d.id}')" class="p-2 rounded-lg bg-slate-900 border border-slate-700 text-indigo-400 hover:text-white text-xs transition" title="Modifier"><i class="fa-solid fa-pen"></i></button>
          <button onclick="deleteDocument('${d.id}')" class="p-2 rounded-lg bg-red-950/60 border border-red-800/80 text-red-400 hover:bg-red-900 hover:text-white text-xs transition" title="Supprimer">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// 7. Rendu des Projets
function renderProjects() {
  const container = document.getElementById('admin-projects-list');
  if (!container || !adminData.portfolio?.projects) return;

  const projs = adminData.portfolio.projects;
  container.innerHTML = projs.map(p => `
    <div class="bg-[#0B101D] border border-slate-800 p-4 rounded-xl flex items-start gap-4">
      <img src="${p.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80'}" class="w-20 h-20 rounded-lg object-cover bg-slate-900 shrink-0">
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between">
          <h5 class="text-sm font-bold text-white truncate">${p.title}</h5>
          <div class="flex gap-2"><button onclick="editItem('project','${p.id}')" class="text-indigo-400 hover:text-white p-1 text-xs" title="Modifier"><i class="fa-solid fa-pen"></i></button><button onclick="deleteProject('${p.id}')" class="text-slate-500 hover:text-red-400 p-1 text-xs">
            <i class="fa-solid fa-trash-can"></i>
          </button></div>
        </div>
        <p class="text-xs text-indigo-400 font-medium">${p.category}</p>
        <p class="text-xs text-slate-400 line-clamp-2 mt-1">${p.description}</p>
      </div>
    </div>
  `).join('');
}

// 8. Rendu des Certificats
function renderCertificates() {
  const container = document.getElementById('admin-certs-list');
  if (!container || !adminData.portfolio?.certificates) return;

  container.innerHTML = adminData.portfolio.certificates.map(c => `
    <div class="bg-[#0B101D] border border-slate-800 p-4 rounded-xl flex items-center justify-between">
      <div>
        <h5 class="text-sm font-bold text-white">${c.title}</h5>
        <p class="text-xs text-indigo-400">${c.issuer} (${c.date})</p>
      </div>
      <div class="flex gap-2"><button onclick="editItem('certificate','${c.id}')" class="text-indigo-400 hover:text-white p-1 text-xs" title="Modifier"><i class="fa-solid fa-pen"></i></button><button onclick="deleteCertificate('${c.id}')" class="text-slate-500 hover:text-red-400 p-1 text-xs">
        <i class="fa-solid fa-trash-can"></i>
      </button></div>
    </div>
  `).join('');
}

// 9. Rendu Expériences et Éducation
function renderTimeline() {
  const expList = document.getElementById('admin-exp-list');
  const eduList = document.getElementById('admin-edu-list');

  if (expList && adminData.portfolio?.experiences) {
    expList.innerHTML = adminData.portfolio.experiences.map(e => `
      <div class="bg-slate-900 p-3 rounded-lg flex items-center justify-between">
        <div>
          <div class="text-xs font-bold text-white">${e.role}</div>
          <div class="text-[11px] text-slate-400">${e.company} (${e.period})</div>
        </div>
        <div class="flex gap-2"><button onclick="editItem('experience','${e.id}')" class="text-indigo-400 hover:text-white text-xs p-1" title="Modifier"><i class="fa-solid fa-pen"></i></button><button onclick="deleteExperience('${e.id}')" class="text-slate-500 hover:text-red-400 text-xs p-1">
          <i class="fa-solid fa-trash-can"></i>
        </button></div>
      </div>
    `).join('');
  }

  if (eduList && adminData.portfolio?.education) {
    eduList.innerHTML = adminData.portfolio.education.map(ed => `
      <div class="bg-slate-900 p-3 rounded-lg flex items-center justify-between">
        <div>
          <div class="text-xs font-bold text-white">${ed.degree}</div>
          <div class="text-[11px] text-slate-400">${ed.institution} (${ed.period})</div>
        </div>
        <div class="flex gap-2"><button onclick="editItem('education','${ed.id}')" class="text-indigo-400 hover:text-white text-xs p-1" title="Modifier"><i class="fa-solid fa-pen"></i></button><button onclick="deleteEducation('${ed.id}')" class="text-slate-500 hover:text-red-400 text-xs p-1">
          <i class="fa-solid fa-trash-can"></i>
        </button></div>
      </div>
    `).join('');
  }
}

// 10. Formulaire Profil
function renderProfileForm() {
  const p = adminData.portfolio?.profile;
  if (!p) return;

  document.getElementById('prof-name').value = p.name || '';
  document.getElementById('prof-badge').value = p.badge || '';
  document.getElementById('prof-headline').value = p.headline || '';
  document.getElementById('prof-subheadline').value = p.subheadline || '';
  document.getElementById('prof-about').value = p.about || '';
  document.getElementById('prof-location').value = p.location || '';
  const photoPreview = document.getElementById('prof-photo-preview');
  if (p.photoUrl) {
    photoPreview.src = p.photoUrl;
    photoPreview.classList.remove('hidden');
  } else {
    photoPreview.classList.add('hidden');
  }
  document.getElementById('prof-stat-exp').value = p.stats?.experienceYears || '';
  document.getElementById('prof-stat-projects').value = p.stats?.projectsCount ?? '';
  document.getElementById('prof-stat-certs').value = p.stats?.certificatesCount ?? '';
  document.getElementById('prof-stat-score').value = p.stats?.accuracyScore || '';
  document.getElementById('prof-available').checked = p.available !== false;
  document.getElementById('prof-tags').value = (p.tags || []).join(', ');
  document.getElementById('prof-email').value = p.email || '';
  document.getElementById('prof-github').value = p.socials?.github || '';
  document.getElementById('prof-linkedin').value = p.socials?.linkedin || '';
}

// 11. Boîte de Réception Messages
function renderMessages() {
  const container = document.getElementById('admin-messages-list');
  if (!container) return;

  const msgs = adminData.messages;
  if (msgs.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-slate-400 text-xs">
        <i class="fa-solid fa-inbox text-2xl mb-2"></i>
        <p>Aucun message reçu pour le moment.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = msgs.map(m => `
    <div class="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${m.read ? '' : 'bg-indigo-950/20'}">
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <span class="text-sm font-bold text-white">${m.name}</span>
          <span class="text-xs text-indigo-400 font-mono">&lt;${m.email}&gt;</span>
          ${!m.read ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-950 text-pink-300 border border-pink-800">NOUVEAU</span>' : ''}
        </div>
        <div class="text-xs font-semibold text-slate-300">${m.subject}</div>
        <p class="text-xs text-slate-400">${m.message}</p>
        <div class="text-[10px] text-slate-400 pt-1">${m.date}</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        ${!m.read ? `
          <button onclick="markMessageRead('${m.id}')" class="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 hover:text-white">
            Marquer comme lu
          </button>
        ` : ''}
        <button onclick="deleteMessage('${m.id}')" class="p-2 rounded-lg bg-red-950/60 border border-red-800 text-red-400 hover:bg-red-900 hover:text-white text-xs">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `).join('');
}

// 12. Actions Documents : Set Primary CV & Delete
window.setPrimaryCV = async function(docId) {
  try {
    const res = await fetch(`/api/admin/documents/${docId}/set-primary`, { method: 'POST' });
    const data = await res.json();
    if (res.ok) {
      showToast('CV principal mis à jour avec succès !', 'success');
      await refreshAdminData();
    } else {
      showToast(data.error || 'Erreur', 'error');
    }
  } catch (e) {
    showToast('Erreur réseau', 'error');
  }
};

const editSchemas = {
  document: { title: 'Modifier le document', endpoint: 'documents', fields: [['title','Titre'],['category','Catégorie'],['description','Description','textarea']] },
  project: { title: 'Modifier le projet', endpoint: 'projects', fields: [['title','Titre'],['category','Catégorie'],['description','Description','textarea'],['tags','Technologies (séparées par des virgules)'],['githubUrl','Lien GitHub'],['demoUrl','Lien démo'],['documentId','ID du document rattaché'],['imageUrl','URL de l’image'],['imageFile','Remplacer l’image','file']] },
  certificate: { title: 'Modifier le certificat', endpoint: 'certificates', fields: [['title','Nom'],['issuer','Organisme émetteur'],['date','Année'],['credentialUrl','Lien du justificatif'],['skills','Compétences (séparées par des virgules)'],['certFile','Remplacer le justificatif','file']] },
  experience: { title: 'Modifier l’expérience', endpoint: 'experiences', fields: [['role','Poste'],['company','Entreprise'],['location','Lieu'],['period','Période'],['description','Description','textarea'],['highlights','Points clés (un par ligne)','textarea']] },
  education: { title: 'Modifier la formation', endpoint: 'education', fields: [['degree','Diplôme'],['institution','Établissement'],['period','Période'],['description','Détails du cursus','textarea']] }
};

window.editItem = function(type, id) {
  const schema = editSchemas[type];
  const list = adminData.portfolio?.[{ document: 'documents', project: 'projects', certificate: 'certificates', experience: 'experiences', education: 'education' }[type]] || [];
  const item = list.find(entry => entry.id === id);
  if (!schema || !item) return;
  document.getElementById('edit-item-modal')?.remove();
  const modal = document.createElement('div');
  modal.id = 'edit-item-modal';
  modal.className = 'fixed inset-0 z-50 bg-black/70 p-4 flex items-center justify-center';
  const fields = schema.fields.map(([name, label, kind]) => {
    const value = Array.isArray(item[name]) ? item[name].join(', ') : (item[name] ?? '');
    const control = kind === 'textarea'
      ? `<textarea name="${name}" rows="3" class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs">${escapeAdminHtml(value)}</textarea>`
      : `<input name="${name}" ${kind === 'file' ? 'type="file"' : `type="text" value="${escapeAdminHtml(value)}"`} class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs">`;
    return `<label class="block text-xs text-slate-300 space-y-1"><span>${label}</span>${control}</label>`;
  }).join('');
  modal.innerHTML = `<form class="bg-[#0F1626] border border-slate-700 rounded-2xl p-6 w-full max-w-xl max-h-[90vh] overflow-y-auto space-y-4"><div class="flex justify-between items-center"><h3 class="text-lg font-bold text-white">${schema.title}</h3><button type="button" data-close class="text-slate-400 hover:text-white text-xl">×</button></div>${fields}<div class="flex justify-end gap-2"><button type="button" data-close class="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs">Annuler</button><button class="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold">Enregistrer</button></div></form>`;
  document.body.appendChild(modal);
  modal.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => modal.remove()));
  modal.addEventListener('click', event => { if (event.target === modal) modal.remove(); });
  modal.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    let options;
    if (type === 'project' || type === 'certificate') {
      options = { method: 'PUT', body: formData };
    } else {
      const payload = Object.fromEntries(formData.entries());
      if (type === 'experience') payload.highlights = payload.highlights.split('\n').map(s => s.trim()).filter(Boolean);
      options = { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) };
    }
    const response = await fetch(`/api/admin/${schema.endpoint}/${id}`, options);
    if (!response.ok) { showToast('La modification a échoué', 'error'); return; }
    modal.remove();
    showToast('Modifications enregistrées', 'success');
    await refreshAdminData();
  });
};

function escapeAdminHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

window.deleteDocument = async function(docId) {
  if (!confirm('Voulez-vous vraiment supprimer ce document ?')) return;
  try {
    const res = await fetch(`/api/admin/documents/${docId}`, { method: 'DELETE' });
    if (res.ok) {
      showToast('Document supprimé', 'success');
      await refreshAdminData();
    }
  } catch (e) {
    showToast('Erreur suppression', 'error');
  }
};

window.deleteProject = async function(id) {
  if (!confirm('Supprimer ce projet ?')) return;
  await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
  showToast('Projet supprimé', 'success');
  await refreshAdminData();
};

window.deleteCertificate = async function(id) {
  if (!confirm('Supprimer ce certificat ?')) return;
  await fetch(`/api/admin/certificates/${id}`, { method: 'DELETE' });
  showToast('Certificat supprimé', 'success');
  await refreshAdminData();
};

window.deleteExperience = async function(id) {
  await fetch(`/api/admin/experiences/${id}`, { method: 'DELETE' });
  await refreshAdminData();
};

window.deleteEducation = async function(id) {
  await fetch(`/api/admin/education/${id}`, { method: 'DELETE' });
  await refreshAdminData();
};

window.markMessageRead = async function(id) {
  await fetch(`/api/admin/messages/${id}/mark-read`, { method: 'POST' });
  await refreshAdminData();
};

window.deleteMessage = async function(id) {
  await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
  await refreshAdminData();
};

// 13. Configuration de la zone de Drag & Drop
function setupDropZone() {
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('doc-file-input');
  const selectedText = document.getElementById('selected-filename-text');
  const fileSelectedBox = document.getElementById('file-selected-name');
  const dropContent = document.getElementById('drop-zone-content');

  if (!dropZone || !fileInput) return;

  dropZone.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      const file = fileInput.files[0];
      selectedText.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
      fileSelectedBox.classList.remove('hidden');
      dropContent.classList.add('hidden');
    }
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.add('border-indigo-500', 'bg-indigo-950/20');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.remove('border-indigo-500', 'bg-indigo-950/20');
    });
  });

  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    if (dt.files && dt.files.length > 0) {
      fileInput.files = dt.files;
      const file = dt.files[0];
      selectedText.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;
      fileSelectedBox.classList.remove('hidden');
      dropContent.classList.add('hidden');
    }
  });
}

// 14. Configuration des formulaires
function setupForms() {
  const profilePhotoInput = document.getElementById('prof-photo-file');
  if (profilePhotoInput) {
    profilePhotoInput.addEventListener('change', () => {
      const file = profilePhotoInput.files[0];
      const preview = document.getElementById('prof-photo-preview');
      if (!file) return;
      preview.src = URL.createObjectURL(file);
      preview.classList.remove('hidden');
    });
  }

  // Upload Document Form
  const docForm = document.getElementById('upload-doc-form');
  const uploadDocBtn = document.getElementById('upload-doc-btn');
  if (docForm) {
    docForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      uploadDocBtn.disabled = true;
      uploadDocBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin"></i> Téléversement en cours...';

      const formData = new FormData(docForm);

      try {
        const res = await fetch('/api/admin/documents', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();

        if (res.ok && data.success) {
          showToast('Document téléversé avec succès !', 'success');
          docForm.reset();
          document.getElementById('file-selected-name').classList.add('hidden');
          document.getElementById('drop-zone-content').classList.remove('hidden');
          await refreshAdminData();
        } else {
          showToast(data.error || 'Erreur lors du téléversement', 'error');
        }
      } catch (err) {
        showToast('Erreur réseau lors de l\'upload', 'error');
      } finally {
        uploadDocBtn.disabled = false;
        uploadDocBtn.innerHTML = '<i class="fa-solid fa-upload"></i> <span>Téléverser le document</span>';
      }
    });
  }

  // Add Project Form
  const projForm = document.getElementById('add-project-form');
  if (projForm) {
    projForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(projForm);
      try {
        const res = await fetch('/api/admin/projects', {
          method: 'POST',
          body: formData
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          showToast('Projet ajouté avec succès !', 'success');
          projForm.reset();
          await refreshAdminData();
        } else {
          showToast(data.error || `Erreur ajout projet (${res.status})`, 'error');
        }
      } catch (err) {
        showToast('Erreur réseau lors de l’ajout du projet', 'error');
      }
    });
  }

  // Add Certificate Form
  const certForm = document.getElementById('add-cert-form');
  if (certForm) {
    certForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(certForm);
      try {
        const res = await fetch('/api/admin/certificates', {
          method: 'POST',
          body: formData
        });
        if (res.ok) {
          showToast('Certificat enregistré avec succès !', 'success');
          certForm.reset();
          await refreshAdminData();
        }
      } catch (e) {
        showToast('Erreur enregistrement certificat', 'error');
      }
    });
  }

  // Add Experience Form
  const expForm = document.getElementById('add-exp-form');
  if (expForm) {
    expForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitButton = expForm.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      try {
        const payload = Object.fromEntries(new FormData(expForm).entries());
        const response = await fetch('/api/admin/experiences', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const result = await response.json().catch(() => ({}));
        if (response.status === 401) {
          window.location.href = '/admin/login.html';
          return;
        }
        if (!response.ok || !result.success) {
          throw new Error(result.error || `Erreur serveur (${response.status})`);
        }
        expForm.reset();
        await refreshAdminData();
        showToast('Expérience enregistrée avec succès.', 'success');
      } catch (error) {
        showToast(error.message || 'Impossible d’enregistrer l’expérience. Vérifiez la connexion au serveur.', 'error');
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  // Add Education Form
  const eduForm = document.getElementById('add-edu-form');
  if (eduForm) {
    eduForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(eduForm);
      const payload = Object.fromEntries(formData.entries());
      await fetch('/api/admin/education', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      showToast('Formation ajoutée', 'success');
      eduForm.reset();
      await refreshAdminData();
    });
  }

  // Edit Profile Form
  const profileForm = document.getElementById('edit-profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const tagsStr = document.getElementById('prof-tags').value;
      const payload = {
        name: document.getElementById('prof-name').value,
        badge: document.getElementById('prof-badge').value,
        headline: document.getElementById('prof-headline').value,
        subheadline: document.getElementById('prof-subheadline').value,
        about: document.getElementById('prof-about').value,
        location: document.getElementById('prof-location').value,
        available: document.getElementById('prof-available').checked,
        stats: {
          experienceYears: document.getElementById('prof-stat-exp').value,
          projectsCount: Number(document.getElementById('prof-stat-projects').value) || 0,
          certificatesCount: Number(document.getElementById('prof-stat-certs').value) || 0,
          accuracyScore: document.getElementById('prof-stat-score').value
        },
        email: document.getElementById('prof-email').value,
        tags: tagsStr.split(',').map(t => t.trim()).filter(Boolean),
        socials: {
          github: document.getElementById('prof-github').value,
          linkedin: document.getElementById('prof-linkedin').value,
          email: 'mailto:' + document.getElementById('prof-email').value
        }
      };

      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const photoFile = document.getElementById('prof-photo-file').files[0];
        if (photoFile) {
          const photoData = new FormData();
          photoData.append('photo', photoFile);
          const photoRes = await fetch('/api/admin/profile/photo', { method: 'POST', body: photoData });
          if (!photoRes.ok) {
            showToast('Profil enregistré, mais le téléversement de la photo a échoué.', 'error');
            await refreshAdminData();
            return;
          }
          document.getElementById('prof-photo-file').value = '';
        }
        showToast('Profil mis à jour !', 'success');
        await refreshAdminData();
      }
    });
  }

  // Change Password Form
  const pwdForm = document.getElementById('change-password-form');
  if (pwdForm) {
    pwdForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const currentPassword = document.getElementById('current-password').value;
      const newPassword = document.getElementById('new-password').value;

      try {
        const res = await fetch('/api/auth/change-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ currentPassword, newPassword })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          showToast('Mot de passe changé avec succès !', 'success');
          pwdForm.reset();
        } else {
          showToast(data.error || 'Erreur changement mot de passe', 'error');
        }
      } catch (e) {
        showToast('Erreur réseau', 'error');
      }
    });
  }
}

// Toast notification helper
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast-alert');
  if (!toast) return;

  toast.className = type === 'success'
    ? 'fixed top-24 right-8 z-50 p-4 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2 max-w-sm transition duration-300 bg-emerald-950 border border-emerald-800 text-emerald-300'
    : 'fixed top-24 right-8 z-50 p-4 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2 max-w-sm transition duration-300 bg-red-950 border border-red-800 text-red-300';

  toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check text-base' : 'fa-triangle-exclamation text-base'}"></i> <span>${message}</span>`;
  toast.classList.remove('hidden');

  setTimeout(() => {
    toast.classList.add('hidden');
  }, 4000);
}
