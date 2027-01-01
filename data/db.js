const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = process.env.PORTFOLIO_DATA_DIR
  ? path.resolve(process.env.PORTFOLIO_DATA_DIR)
  : (process.env.NODE_ENV === 'production' && process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY
    ? '/tmp/portfolio-ai-admin'
    : __dirname);
const DB_PATH = path.join(DATA_DIR, 'database.json');
const SEED_DB_PATH = path.join(__dirname, 'seed.json');
const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY || '';
const SUPABASE_TABLE = 'portfolio_data';
const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_SECRET_KEY);
if (Boolean(SUPABASE_URL) !== Boolean(SUPABASE_SECRET_KEY)) {
  throw new Error('Configurez ensemble SUPABASE_URL et SUPABASE_SECRET_KEY.');
}
let cachedData = null;

async function supabaseRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (!response.ok) {
    const details = await response.text().catch(() => '');
    throw new Error(`Supabase ${response.status}: ${details.slice(0, 400)}`);
  }
  if (response.status === 204) return null;
  const responseText = await response.text();
  if (!responseText.trim()) return null;
  try {
    return JSON.parse(responseText);
  } catch (error) {
    throw new Error(`Réponse JSON invalide de Supabase : ${error.message}`);
  }
}

async function readSupabaseData() {
  const rows = await supabaseRequest(`${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?id=eq.main&select=payload`);
  return rows[0]?.payload || null;
}

async function writeSupabaseData(data) {
  await supabaseRequest(`${SUPABASE_URL}/rest/v1/${SUPABASE_TABLE}?on_conflict=id`, {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ id: 'main', payload: data, updated_at: new Date().toISOString() })
  });
}

// Données initiales par défaut
const defaultData = {
  admin: {
    username: 'admin',
    // Hash bcrypt pour 'admin123'
    passwordHash: bcrypt.hashSync('admin123', 10),
    email: 'contact@hamzabaadi.ai'
  },
  profile: {
    name: 'Hamza Baadi',
    badge: 'ARTIFICIAL INTELLIGENCE ENGINEER • MOROCCO',
    headline: 'I build intelligent systems that serve the real world.',
    subheadline: 'Hamza Baadi — applied AI, NLP, computer vision, and full-stack development.',
    about: "Passionné par l'intelligence artificielle appliquée et l'ingénierie logicielle. Je conçois et déploie des systèmes intelligents robustes, des pipelines NLP avancés (LLM, RAG, Analyse de Sentiments) aux modèles de Computer Vision et architectures Web scalables.",
    email: 'Hamzabaadi428@gmail.com',
    location: 'Maroc',
    available: true,
    cvDocumentId: 'doc-cv-default',
    tags: [
      'Python', 'IA', 'ML & DL', 'Computer Vision', 'LLM & RAG', 
      'NLP', 'Full Stack', 'Freelance', 'CDI', 'FastAPI', 'Node.js', 'PyTorch'
    ],
    socials: {
      github: 'https://github.com/BaadiHamza',
      linkedin: 'https://linkedin.com/in/hamzabaadi',
      email: 'mailto:Hamzabaadi428@gmail.com'
    },
    stats: {
      projectsCount: 12,
      certificatesCount: 8,
      experienceYears: '2+',
      accuracyScore: '89.2%'
    }
  },
  documents: [
    {
      id: 'doc-cv-default',
      title: 'CV - Hamza Baadi (Ingénieur IA)',
      category: 'CV',
      filename: 'CV_Hamza_Baadi.pdf',
      originalName: 'CV_Hamza_Baadi.pdf',
      fileSize: '185 KB',
      mimeType: 'application/pdf',
      uploadDate: '2026-11-20',
      isPrimaryCV: true,
      description: 'Curriculum Vitae complet détaillant les projets NLP, Vision et compétences full-stack.'
    },
    {
      id: 'doc-cert-1',
      title: 'Certificat Deep Learning Specialization',
      category: 'Certificat',
      filename: 'certificat_deep_learning.pdf',
      originalName: 'DeepLearning_Specialization.pdf',
      fileSize: '320 KB',
      mimeType: 'application/pdf',
      uploadDate: '2026-10-15',
      isPrimaryCV: false,
      description: 'Spécialisation complète en réseaux profonds, CNN, RNN et optimisation.'
    },
    {
      id: 'doc-report-nlp',
      title: 'Rapport Technique - Analyse de Sentiments NLP',
      category: 'Rapport',
      filename: 'rapport_projet_nlp.pdf',
      originalName: 'Rapport_Technique_NLP_Sentiment.pdf',
      fileSize: '1.2 MB',
      mimeType: 'application/pdf',
      uploadDate: '2026-11-22',
      isPrimaryCV: false,
      description: 'Étude comparative LinearSVC vs Naive Bayes sur le corpus IMDb (50k avis).'
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Analyse Automatique de Sentiments (NLP)',
      category: 'NLP & LLM',
      description: 'Système complet de classification de polarité sur 50 000 critiques de films IMDb avec pipeline TF-IDF bi-grammes, LinearSVC et interface interactive Streamlit (F1: 89.1%).',
      tags: ['Python', 'NLP', 'TF-IDF', 'LinearSVC', 'Streamlit', 'Scikit-Learn'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      githubUrl: 'https://github.com/BaadiHamza/Analyse-des-sentiments-avec-NLP',
      demoUrl: 'http://localhost:8501',
      documentId: 'doc-report-nlp',
      featured: true
    },
    {
      id: 'proj-2',
      title: 'Système Intelligent de Vision par Ordinateur',
      category: 'Computer Vision',
      description: 'Détection en temps réel et segmentation d\'objets avec YOLOv8 et OpenCV pour le contrôle qualité industriel et l\'analyse de flux vidéo.',
      tags: ['PyTorch', 'YOLOv8', 'OpenCV', 'CUDA', 'Python'],
      image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=800&q=80',
      githubUrl: 'https://github.com/BaadiHamza',
      demoUrl: '#',
      documentId: '',
      featured: true
    },
    {
      id: 'proj-3',
      title: 'RAG Multi-Documents & Assistant IA',
      category: 'LLM & RAG',
      description: 'Architecture de Retrieval-Augmented Generation avec base vectorielle (ChromaDB / LangChain) permettant d\'interroger des corpus documentaires volumineux.',
      tags: ['LangChain', 'OpenAI', 'ChromaDB', 'FastAPI', 'React'],
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      githubUrl: 'https://github.com/BaadiHamza',
      demoUrl: '#',
      documentId: '',
      featured: true
    }
  ],
  certificates: [
    {
      id: 'cert-1',
      title: 'Deep Learning Specialization',
      issuer: 'DeepLearning.AI / Coursera',
      date: '2025',
      credentialUrl: 'https://coursera.org',
      documentId: 'doc-cert-1',
      skills: ['Neural Networks', 'CNN', 'RNN', 'Transformers']
    },
    {
      id: 'cert-2',
      title: 'Natural Language Processing with Attention Models',
      issuer: 'DeepLearning.AI',
      date: '2025',
      credentialUrl: '',
      documentId: '',
      skills: ['BERT', 'Transformers', 'Sentiment Analysis', 'Hugging Face']
    },
    {
      id: 'cert-3',
      title: 'Machine Learning Engineering for Production (MLOps)',
      issuer: 'DeepLearning.AI',
      date: '2024',
      credentialUrl: '',
      documentId: '',
      skills: ['Model Deployment', 'Docker', 'MLflow', 'FastAPI']
    }
  ],
  experiences: [
    {
      id: 'exp-1',
      role: 'Ingénieur IA & Data Science (Projet / Stage)',
      company: 'Innovation Labs',
      location: 'Maroc',
      period: '2025 - Présent',
      description: 'Développement de pipelines de traitement du langage naturel (NLP), fine-tuning de modèles de classification et déploiement d\'APIs performantes.',
      highlights: [
        'Conception d\'un modèle NLP de classification textuelle atteignant 89.1% d\'accuracy.',
        'Mise en production d\'interfaces interactives et intégration de dashboards analytiques.',
        'Optimisation des temps d\'inférence et vectorisation TF-IDF & Embeddings.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Développeur Full Stack & IA',
      company: 'Projets Freelance & Universitaires',
      location: 'Maroc',
      period: '2024 - 2025',
      description: 'Création d\'applications web intelligentes intégrant des APIs d\'IA générative et de vision par ordinateur.',
      highlights: [
        'Architecture d\'applications complètes (Node.js, Python, Express, Tailwind).',
        'Gestion de bases de données, authentification sécurisée et upload de documents.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Diplôme d\'Ingénieur en Intelligence Artificielle & Génie Informatique',
      institution: 'École Nationale des Sciences Appliquées / Université',
      period: '2021 - 2026',
      description: 'Formation approfondie en mathématiques appliquées, apprentissage automatique, vision artificielle, NLP et systèmes distribués.'
    },
    {
      id: 'edu-2',
      degree: 'Classes Préparatoires aux Grandes Écoles (CPGE) / Cycle Préparatoire',
      institution: 'Filière Scientifique & Technique',
      period: '2021 - 2023',
      description: 'Mathématiques, physique, algorithmique avancée et programmation structurée.'
    }
  ],
  messages: []
};

// Initialise local JSON fallback, or hydrates the in-memory cache from Supabase.
function initLocalDB() {
  if (!fs.existsSync(DB_PATH)) {
    if (process.env.NODE_ENV === 'production' && process.env.PORTFOLIO_DATA_DIR && !process.env.ADMIN_PASSWORD && !hasSupabase) {
      throw new Error('ADMIN_PASSWORD doit être configuré avant la première initialisation de la base.');
    }
    fs.mkdirSync(DATA_DIR, { recursive: true });
    let initialData = defaultData;
    if (DB_PATH !== path.join(__dirname, 'database.json') && fs.existsSync(SEED_DB_PATH)) {
      initialData = JSON.parse(fs.readFileSync(SEED_DB_PATH, 'utf-8'));
    }
    if (process.env.ADMIN_PASSWORD) {
      initialData.admin = {
        ...initialData.admin,
        username: process.env.ADMIN_USERNAME || initialData.admin.username || 'admin',
        passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD, 12)
      };
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
  }
  cachedData = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

async function initDB() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) initLocalDB();
  else cachedData = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));

  if (!hasSupabase) {
    if (process.env.NODE_ENV === 'production') {
      console.warn('Supabase non configuré : les données utilisent le stockage local, qui peut être éphémère sur Render.');
    }
    return;
  }

  const remoteData = await readSupabaseData();
  if (remoteData) {
    cachedData = remoteData;
    fs.writeFileSync(DB_PATH, JSON.stringify(cachedData, null, 2), 'utf-8');
    console.log('Base portfolio chargée depuis Supabase.');
  } else {
    if (process.env.NODE_ENV === 'production' && !process.env.ADMIN_PASSWORD) {
      throw new Error('ADMIN_PASSWORD doit être défini dans Render avant la première initialisation Supabase.');
    }
    await writeSupabaseData(cachedData);
    console.log('Base portfolio initialisée dans Supabase.');
  }
}

function readDB() {
  if (!cachedData) initLocalDB();
  try {
    return JSON.parse(JSON.stringify(cachedData));
  } catch (err) {
    console.error('Erreur lecture DB:', err);
    return defaultData;
  }
}

async function writeDB(data) {
  try {
    if (hasSupabase) await writeSupabaseData(data);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    cachedData = data;
    return true;
  } catch (err) {
    console.error('Erreur écriture DB:', err);
    return false;
  }
}

module.exports = {
  readDB,
  writeDB,
  initDB,
  hasSupabase,
  supabaseUrl: SUPABASE_URL,
  supabaseSecretKey: SUPABASE_SECRET_KEY,
  supabaseBucket: process.env.SUPABASE_STORAGE_BUCKET || 'portfolio-uploads'
};
