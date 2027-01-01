// Main Portfolio JavaScript

let portfolioData = null;
let currentLanguage = localStorage.getItem('language') || 'fr';

const translations = {
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.skills': 'Compétences',
    'nav.projects': 'Projets',
    'nav.certificates': 'Certificats',
    'nav.experience': 'Expérience',
    'nav.documents': 'Documents & CV',
    'nav.contact': 'Contact',
    'hero.exploreProjects': 'Explorer les projets',
    'hero.downloadCV': 'Télécharger mon CV',
    'about.tag': 'À PROPOS',
    'about.title': "Créer de la valeur grâce à l'Intelligence Artificielle",
    'about.statExp': "Années d'Expérience",
    'about.statProj': "Projets IA Réalisés",
    'about.statCerts': "Certifications",
    'about.statScore': "Score F1 Modèle NLP",
    'skills.tag': 'COMPÉTENCES',
    'skills.title': 'Stack Technique & Expertises',
    'projects.tag': 'PORTFOLIO',
    'projects.title': 'Projets Récents & Réalisations',
    'certificates.tag': 'RECONNAISSANCES',
    'certificates.title': 'Certifications Professionnelles',
    'exp.title': 'Expérience Professionnelle',
    'edu.title': 'Formation & Diplômes',
    'docs.badge': 'Espace Documents & CV',
    'docs.title': 'Documents & Justificatifs Officiels',
    'docs.subtitle': "Téléchargez ou consultez en ligne mon CV à jour, rapports de projets et certificats académiques gérés directement depuis l'espace admin.",
    'contact.tag': 'CONTACT',
    'contact.title': 'Discutons de vos projets en IA',
    'contact.desc': "Vous avez une opportunité (CDI, Stage de fin d'études, mission Freelance) ou souhaitez échanger autour d'un pipeline NLP ou Computer Vision ? N'hésitez pas à me contacter directement."
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.certificates': 'Certificates',
    'nav.experience': 'Experience',
    'nav.documents': 'Documents & CV',
    'nav.contact': 'Contact',
    'hero.exploreProjects': 'Explore projects',
    'hero.downloadCV': 'Download my CV',
    'about.tag': 'ABOUT',
    'about.title': 'Building intelligent systems that serve the real world',
    'about.statExp': 'Years Experience',
    'about.statProj': 'AI Projects Done',
    'about.statCerts': 'Certifications',
    'about.statScore': 'NLP F1 Score',
    'skills.tag': 'SKILLS',
    'skills.title': 'Technical Stack & Expertise',
    'projects.tag': 'PORTFOLIO',
    'projects.title': 'Recent Projects & Deliverables',
    'certificates.tag': 'CREDENTIALS',
    'certificates.title': 'Professional Certifications',
    'exp.title': 'Professional Experience',
    'edu.title': 'Education & Degrees',
    'docs.badge': 'Download Center',
    'docs.title': 'Official Documents & Credentials',
    'docs.subtitle': 'Download or preview online my latest resume, project reports, and academic certificates managed dynamically from the admin panel.',
    'contact.tag': 'CONTACT',
    'contact.title': "Let's discuss your AI projects",
    'contact.desc': 'Have an opportunity (Full-time, End-of-studies internship, Freelance) or want to collaborate on NLP or Computer Vision pipelines? Feel free to contact me.'
  }
};

const portfolioEnglish = {
  'À propos': 'About',
  "Créer de la valeur grâce à l'Intelligence Artificielle": 'Building intelligent systems that serve the real world',
  "Passionné par l'apprentissage automatique, les modèles de fondation et l'ingénierie logicielle. Je m'attache à transformer des recherches complexes en applications fiables, utilisables et directement impactantes pour le monde réel.": 'Passionate about machine learning, foundation models, and software engineering, I turn complex research into reliable, useful applications with real-world impact.',
  "Années d'Expérience": 'Years of Experience',
  'Projets IA Réalisés': 'AI Projects Delivered',
  'Certifications Spécialisées': 'Specialized Certifications',
  'Score F1 Précision Modèle': 'Model F1 Score',
  'Compétences': 'Skills',
  'Stack Technique & Expertises': 'Technical Stack & Expertise',
  'Algorithmes supervisés et non-supervisés, réseaux de neurones profonds, évaluation statistique rigoureuse.': 'Supervised and unsupervised algorithms, deep neural networks, and rigorous statistical evaluation.',
  "Traitement du langage naturel, analyse de sentiments, modèles d'attention, RAG et vectorisation avancée.": 'Natural language processing, sentiment analysis, attention models, RAG, and advanced vectorization.',
  "Développement d'interfaces ergonomiques, APIs REST performantes et industrialisation des modèles.": 'Building intuitive interfaces, high-performance REST APIs, and production-ready models.',
  'Tous': 'All',
  'Validation officielle des compétences techniques en IA et génie logiciel.': 'Official validation of technical skills in AI and software engineering.',
  'Téléchargez ou consultez en ligne mon CV à jour, rapports de projets et certificats académiques gérés directement depuis l’espace admin.': 'Download or preview my latest resume, project reports, and academic certificates managed through the admin panel.',
  'Télécharger le CV Actif (PDF)': 'Download Current Resume (PDF)',
  "Vous avez une opportunité (CDI, Stage de fin d'études, mission Freelance) ou souhaitez échanger autour d'un pipeline NLP ou Computer Vision ? N'hésitez pas à me contacter directement.": 'Have an opportunity (full-time role, end-of-studies internship, or freelance mission) or want to discuss an NLP or computer vision project? Feel free to contact me.',
  'Votre Nom': 'Your Name',
  'Votre Email': 'Your Email',
  'Sujet': 'Subject',
  'Message': 'Message',
  'Envoyer le Message': 'Send Message',
  '— Tous droits réservés.': '— All rights reserved.',
  'Haut de page': 'Back to top',
  'Espace Administrateur': 'Admin Area',
  'Assistant Virtuel': 'Virtual Assistant',
  'En ligne': 'Online',
  "Bonjour ! Je suis l'assistant interactif de": 'Hi! I am the interactive assistant for',
  'Posez-moi une question sur ses': 'Ask me about their',
  'son': 'their',
  'ou ses': 'or their',
  'compétences': 'skills',
  'Aperçu du document': 'Document Preview',
  'Télécharger': 'Download',
  'Chat with my assistant': 'Chat with my assistant',
  'Disponible': 'Available',
  'Indisponible': 'Unavailable',
  'Localisation': 'Location',
  'Maroc • Disponible en mobilité / remote': 'Morocco • Open to relocation / remote',
  "L'assistant réfléchit...": 'The assistant is thinking...',
  'Désolé, une erreur est survenue. Veuillez réessayer.': 'Sorry, something went wrong. Please try again.'
};

function captureStaticTextSources() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.codexSourceText) node.codexSourceText = node.nodeValue;
  }
}

function translatePortfolioStatic(language) {
  captureStaticTextSources();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('[data-i18n]')) continue;
    const source = node.codexSourceText ?? node.nodeValue;
    const phrase = source.trim();
    if (!phrase) continue;
    const translated = language === 'en' ? portfolioEnglish[phrase] : phrase;
    if (translated) node.nodeValue = source.replace(phrase, translated);
  }
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    if (!el.dataset.codexSourcePlaceholder) el.dataset.codexSourcePlaceholder = el.placeholder;
    const source = el.dataset.codexSourcePlaceholder;
    el.placeholder = language === 'en' ? (portfolioEnglish[source] || source) : source;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  loadPortfolioData();
  setupEventListeners();
  setupChatbot();
});

// 1. Initialisation du thème Sombre / Clair
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;
  const isDark = localStorage.getItem('theme') !== 'light';
  
  if (isDark) {
    document.documentElement.classList.add('dark');
    toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    document.documentElement.classList.remove('dark');
    toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }

  toggleBtn.addEventListener('click', () => {
    const isNowDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isNowDark ? 'dark' : 'light');
    toggleBtn.innerHTML = isNowDark 
      ? '<i class="fa-solid fa-sun"></i>' 
      : '<i class="fa-solid fa-moon"></i>';
  });
  window.addEventListener('storage', event => {
    if (event.key !== 'theme') return;
    const dark = event.newValue !== 'light';
    document.documentElement.classList.toggle('dark', dark);
    toggleBtn.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });
}

// 2. Gestion de la Langue FR / EN
function initLanguage() {
  const btnFr = document.getElementById('lang-fr');
  const btnEn = document.getElementById('lang-en');

  btnFr?.addEventListener('click', () => switchLanguage('fr'));
  btnEn?.addEventListener('click', () => switchLanguage('en'));
  switchLanguage(currentLanguage);
  window.addEventListener('storage', event => {
    if (event.key === 'language' && event.newValue) switchLanguage(event.newValue);
  });
}

function switchLanguage(lang) {
  if (!['fr', 'en'].includes(lang)) lang = 'fr';
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  document.documentElement.lang = lang;
  const btnFr = document.getElementById('lang-fr');
  const btnEn = document.getElementById('lang-en');

  if (lang === 'fr') {
    btnFr.className = 'px-2.5 py-1 rounded-full bg-blue-600 text-white transition';
    btnEn.className = 'px-2.5 py-1 rounded-full text-slate-400 hover:text-white transition';
  } else {
    btnEn.className = 'px-2.5 py-1 rounded-full bg-blue-600 text-white transition';
    btnFr.className = 'px-2.5 py-1 rounded-full text-slate-400 hover:text-white transition';
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  translatePortfolioStatic(lang);
}

// 3. Chargement des données depuis l'API REST
async function loadPortfolioData() {
  try {
    const res = await fetch('/api/portfolio');
    if (!res.ok) throw new Error('Erreur chargement portfolio');
    portfolioData = await res.json();
    renderProfile(portfolioData.profile);
    renderProjects(portfolioData.projects);
    renderCertificates(portfolioData.certificates);
    renderExperiences(portfolioData.experiences);
    renderEducation(portfolioData.education);
    renderDocuments(portfolioData.documents, portfolioData.primaryCV);
    translatePortfolioStatic(currentLanguage);
  } catch (err) {
    console.error('Erreur:', err);
  }
}

// 4. Rendu du Profil et Hero
function renderProfile(p) {
  if (!p) return;
  document.getElementById('nav-name').textContent = p.name;
  document.getElementById('hero-badge').textContent = p.badge || 'ARTIFICIAL INTELLIGENCE ENGINEER • MOROCCO';
  document.getElementById('hero-headline').textContent = p.headline || 'I build intelligent systems that serve the real world.';
  document.getElementById('hero-subheadline').textContent = p.subheadline || '';
  document.getElementById('about-text').textContent = p.about || '';
  if (p.photoUrl) document.getElementById('hero-img').src = p.photoUrl;
  document.getElementById('hero-card-name').textContent = p.name || '';
  document.getElementById('hero-card-role').textContent = p.subheadline || p.headline || '';
  if (p.available === false) {
    document.getElementById('hero-availability-text').textContent = 'Indisponible';
    document.getElementById('hero-availability').className = 'flex items-center gap-1.5 text-xs text-slate-300 bg-slate-800/90 border border-slate-700 px-2.5 py-1 rounded-full';
    document.querySelector('#hero-availability .w-2').className = 'w-2 h-2 rounded-full bg-slate-400';
  } else {
    document.getElementById('hero-availability-text').textContent = 'Disponible';
  }
  
  if (p.email) {
    document.getElementById('contact-email').textContent = p.email;
    document.getElementById('contact-email').href = `mailto:${p.email}`;
    document.getElementById('social-email').href = `mailto:${p.email}`;
  }
  if (p.socials?.github) document.getElementById('social-github').href = p.socials.github;
  if (p.socials?.linkedin) document.getElementById('social-linkedin').href = p.socials.linkedin;

  // Stats
  if (p.stats) {
    if (p.stats.experienceYears) document.getElementById('stat-exp').textContent = p.stats.experienceYears;
    if (p.stats.projectsCount) document.getElementById('stat-projects').textContent = p.stats.projectsCount + '+';
    if (p.stats.certificatesCount) document.getElementById('stat-certs').textContent = p.stats.certificatesCount + '+';
    if (p.stats.accuracyScore) document.getElementById('stat-score').textContent = p.stats.accuracyScore;
  }

  // Tags badges
  const tagsContainer = document.getElementById('hero-tags-container');
  if (p.tags && p.tags.length > 0) {
    tagsContainer.innerHTML = p.tags.map(tag => `
      <span class="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-medium hover:border-indigo-500/50 hover:text-white transition">
        ${tag}
      </span>
    `).join('');
  }
}

// 5. Rendu des Projets avec filtres
function renderProjects(projects, filter = 'all') {
  const container = document.getElementById('projects-container');
  if (!container || !projects) return;

  const filtered = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()));

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center text-slate-400">
        <i class="fa-solid fa-folder-open text-3xl mb-3"></i>
        <p>Aucun projet dans cette catégorie pour le moment.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => {
    // Si un document est rattaché au projet
    let docLinkHtml = '';
    if (p.documentId && portfolioData?.documents) {
      const doc = portfolioData.documents.find(d => d.id === p.documentId);
      if (doc) {
        docLinkHtml = `
          <button onclick="previewDocument('${doc.url}', '${doc.title}')" class="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold">
            <i class="fa-solid fa-file-pdf"></i> Rapport PDF
          </button>
        `;
      }
    }

    return `
      <div class="bg-[#0F1626] border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition duration-300 group flex flex-col shadow-xl">
        <div class="relative h-48 overflow-hidden bg-slate-900">
          <img src="${p.image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'}" 
               alt="${p.title}" 
               class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-indigo-400 border border-slate-700">
            ${p.category}
          </div>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <h4 class="text-lg font-bold text-white group-hover:text-indigo-400 transition">${p.title}</h4>
            <p class="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">${p.description}</p>
          </div>

          <div class="space-y-4 pt-2">
            <div class="flex flex-wrap gap-1.5">
              ${(p.tags || []).map(t => `<span class="text-[11px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400 font-mono">${t}</span>`).join('')}
            </div>

            <div class="flex items-center justify-between pt-3 border-t border-slate-800/80">
              <div class="flex items-center gap-3">
                ${p.githubUrl ? `
                  <a href="${p.githubUrl}" target="_blank" class="text-slate-400 hover:text-white text-sm flex items-center gap-1.5 transition">
                    <i class="fa-brands fa-github"></i> Code
                  </a>
                ` : ''}
                ${p.demoUrl && p.demoUrl !== '#' ? `
                  <a href="${p.demoUrl}" target="_blank" class="text-indigo-400 hover:text-indigo-300 text-sm flex items-center gap-1.5 font-semibold transition">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Démo
                  </a>
                ` : ''}
              </div>
              ${docLinkHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 6. Rendu des Certificats
function renderCertificates(certs) {
  const container = document.getElementById('certificates-container');
  if (!container || !certs) return;

  container.innerHTML = certs.map(c => {
    let actionBtn = '';
    if (c.documentId && portfolioData?.documents) {
      const doc = portfolioData.documents.find(d => d.id === c.documentId);
      if (doc) {
        actionBtn = `
          <button onclick="previewDocument('${doc.url}', '${c.title}')" class="px-3.5 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition">
            <i class="fa-solid fa-eye"></i> Justificatif PDF
          </button>
        `;
      }
    } else if (c.credentialUrl) {
      actionBtn = `
        <a href="${c.credentialUrl}" target="_blank" class="px-3.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Lien Externe
        </a>
      `;
    }

    return `
      <div class="bg-[#0F1626] border border-slate-800 p-6 rounded-2xl hover:border-indigo-500/50 transition flex flex-col justify-between shadow-xl">
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <div class="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
              <i class="fa-solid fa-award"></i>
            </div>
            <span class="text-xs font-mono text-slate-400">${c.date}</span>
          </div>

          <h4 class="text-base font-bold text-white">${c.title}</h4>
          <p class="text-xs text-indigo-400 font-medium">${c.issuer}</p>

          <div class="flex flex-wrap gap-1.5 pt-2">
            ${(c.skills || []).map(s => `<span class="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">${s}</span>`).join('')}
          </div>
        </div>

        <div class="pt-5 mt-4 border-t border-slate-800 flex items-center justify-end">
          ${actionBtn}
        </div>
      </div>
    `;
  }).join('');
}

// 7. Rendu des Expériences
function renderExperiences(exps) {
  const container = document.getElementById('experience-container');
  if (!container || !exps) return;

  container.innerHTML = exps.map(e => `
    <div class="relative pl-12 group">
      <!-- Dot on timeline -->
      <div class="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-indigo-600 border-4 border-[#080C14] group-hover:scale-125 transition"></div>
      
      <div class="bg-[#0F1626] border border-slate-800 p-6 rounded-2xl hover:border-indigo-500/50 transition space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="text-base font-bold text-white">${e.role}</h4>
          <span class="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 font-semibold">${e.period}</span>
        </div>
        <div class="text-xs text-slate-400 font-medium">${e.company} • ${e.location}</div>
        <p class="text-xs text-slate-300 leading-relaxed pt-1">${e.description}</p>
        
        ${e.highlights && e.highlights.length > 0 ? `
          <ul class="text-xs text-slate-400 space-y-1 pt-2 list-disc list-inside">
            ${e.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
        ` : ''}
      </div>
    </div>
  `).join('');
}

// 8. Rendu de l'Éducation
function renderEducation(edu) {
  const container = document.getElementById('education-container');
  if (!container || !edu) return;

  container.innerHTML = edu.map(ed => `
    <div class="relative pl-12 group">
      <div class="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-cyan-500 border-4 border-[#080C14] group-hover:scale-125 transition"></div>
      
      <div class="bg-[#0F1626] border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/50 transition space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="text-base font-bold text-white">${ed.degree}</h4>
          <span class="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 font-semibold">${ed.period}</span>
        </div>
        <div class="text-xs text-slate-400 font-medium">${ed.institution}</div>
        <p class="text-xs text-slate-300 leading-relaxed pt-1">${ed.description}</p>
      </div>
    </div>
  `).join('');
}

// 9. Rendu de la section Documents & CV (Crucial pour la demande de l'utilisateur)
function renderDocuments(docs, primaryCV) {
  const container = document.getElementById('documents-list');
  if (!container || !docs) return;

  if (docs.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-slate-400">
        <i class="fa-solid fa-file-circle-xmark text-3xl mb-2"></i>
        <p>Aucun document public n'a encore été publié.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = docs.map(d => {
    const isCV = d.isPrimaryCV || d.category === 'CV';
    
    // Icône selon extension / catégorie
    let iconClass = 'fa-file-pdf text-red-400';
    if (d.category === 'Certificat') iconClass = 'fa-award text-amber-400';
    if (d.category === 'Rapport') iconClass = 'fa-book-bookmark text-cyan-400';

    return `
      <div class="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/60 transition">
        
        <div class="flex items-start sm:items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xl shrink-0">
            <i class="fa-solid ${iconClass}"></i>
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h5 class="text-sm font-bold text-white">${d.title}</h5>
              ${isCV ? `
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-700">
                  CV PRINCIPAL
                </span>
              ` : `
                <span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-400">
                  ${d.category}
                </span>
              `}
            </div>
            <p class="text-xs text-slate-400 mt-1">${d.description || 'Document technique téléchargeable'}</p>
            <div class="flex items-center gap-3 text-[11px] text-slate-400 font-mono mt-1.5">
              <span><i class="fa-regular fa-calendar text-[10px]"></i> ${d.uploadDate || '2026'}</span>
              <span>•</span>
              <span><i class="fa-solid fa-hard-drive text-[10px]"></i> ${d.fileSize || 'PDF'}</span>
            </div>
          </div>
        </div>

        <!-- Action buttons -->
        <div class="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
          <button onclick="previewDocument('${d.url}', '${d.title}')" class="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition">
            <i class="fa-solid fa-eye text-indigo-400"></i>
            <span>Aperçu</span>
          </button>
          
          <a href="${d.url}" download class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm">
            <i class="fa-solid fa-download"></i>
            <span>Télécharger</span>
          </a>
        </div>

      </div>
    `;
  }).join('');
}

// 10. Prévisualisation d'un document dans la modale
window.previewDocument = function(url, title) {
  const modal = document.getElementById('preview-modal');
  const iframe = document.getElementById('preview-modal-iframe');
  const titleEl = document.getElementById('preview-modal-title');
  const downloadBtn = document.getElementById('preview-modal-download');

  titleEl.innerHTML = `<i class="fa-solid fa-file-pdf text-red-400"></i> ${title}`;
  iframe.src = url;
  downloadBtn.href = url;
  modal.classList.remove('hidden');
};

// 11. Événements globaux & Filtres
function setupEventListeners() {
  // Mobile menu
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Close preview modal
  const previewModal = document.getElementById('preview-modal');
  const closePreviewBtn = document.getElementById('preview-modal-close');
  if (closePreviewBtn) {
    closePreviewBtn.addEventListener('click', () => {
      previewModal.classList.add('hidden');
      document.getElementById('preview-modal-iframe').src = '';
    });
  }

  // Project filters
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      renderProjects(portfolioData?.projects || [], cat);
    });
  });

  // Contact form submission
  const contactForm = document.getElementById('contact-form');
  const alertBox = document.getElementById('contact-alert');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner animate-spin"></i> Envoi en cours...';

      const formData = new FormData(contactForm);
      const payload = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
      };

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();

        alertBox.classList.remove('hidden', 'bg-red-950', 'text-red-300', 'border-red-800');
        alertBox.classList.add('bg-emerald-950', 'text-emerald-300', 'border', 'border-emerald-800');
        alertBox.textContent = data.message || 'Votre message a bien été envoyé !';
        contactForm.reset();
      } catch (err) {
        alertBox.classList.remove('hidden', 'bg-emerald-950', 'text-emerald-300', 'border-emerald-800');
        alertBox.classList.add('bg-red-950', 'text-red-300', 'border', 'border-red-800');
        alertBox.textContent = "Erreur lors de l'envoi du message. Veuillez réessayer.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Envoyer le Message</span>';
      }
    });
  }
}

// 12. Chatbot Assistant Virtuel
function setupChatbot() {
  const toggleBtn = document.getElementById('chatbot-toggle-btn');
  const closeBtn = document.getElementById('chatbot-close-btn');
  const modal = document.getElementById('chatbot-modal');
  const form = document.getElementById('chatbot-form');
  const input = document.getElementById('chatbot-input');
  const messagesBox = document.getElementById('chatbot-messages');

  if (!toggleBtn || !modal) return;

  toggleBtn.addEventListener('click', () => {
    modal.classList.toggle('hidden');
    if (!modal.classList.contains('hidden')) {
      input.focus();
    }
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  // Quick prompt buttons
  document.querySelectorAll('.quick-chat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const txt = btn.textContent.replace(/[📄🎬📬?]/g, '').trim();
      input.value = txt;
      form.dispatchEvent(new Event('submit'));
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    // Add user message to UI
    messagesBox.innerHTML += `
      <div class="flex justify-end">
        <div class="bg-indigo-600 text-white p-3 rounded-xl rounded-tr-none max-w-[85%]">
          ${escapeHtml(query)}
        </div>
      </div>
    `;
    input.value = '';
    messagesBox.scrollTop = messagesBox.scrollHeight;

    // Loading indicator
    const loadingId = 'loading-' + Date.now();
    messagesBox.innerHTML += `
      <div id="${loadingId}" class="bg-slate-900 border border-slate-800 p-3 rounded-xl rounded-tl-none text-slate-400 max-w-[85%] flex items-center gap-2">
        <i class="fa-solid fa-circle-notch animate-spin text-indigo-400"></i> L'assistant réfléchit...
      </div>
    `;
    messagesBox.scrollTop = messagesBox.scrollHeight;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query })
      });
      const data = await res.json();
      
      const loadingEl = document.getElementById(loadingId);
      if (loadingEl) loadingEl.remove();

      messagesBox.innerHTML += `
        <div class="bg-slate-900 border border-slate-800 p-3 rounded-xl rounded-tl-none text-slate-200 max-w-[85%] leading-relaxed">
          ${data.reply}
        </div>
      `;
    } catch (err) {
      const loadingEl = document.getElementById(loadingId);
      if (loadingEl) loadingEl.remove();
      messagesBox.innerHTML += `
        <div class="bg-red-950/80 border border-red-800 text-red-300 p-3 rounded-xl rounded-tl-none max-w-[85%]">
          Désolé, une erreur est survenue. Veuillez réessayer.
        </div>
      `;
    }
    messagesBox.scrollTop = messagesBox.scrollHeight;
  });
}

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, m => map[m]);
}
