// Modern Portfolio Application Engine
let portfolioData = null;
let currentLang = localStorage.getItem('portfolio_lang') || 'fr';
let currentTheme = localStorage.getItem('portfolio_theme') || 'dark';

// Translations Dictionary
const I18N = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      certificates: "Certificats",
      experience: "Expérience",
      education: "Formation",
      contact: "Contact",
      admin: "⚙️ Admin"
    },
    hero: {
      exploreProjects: "Explorer les projets",
      downloadCV: "Télécharger mon CV",
      roleBadge: "● INGÉNIEUR EN INTELLIGENCE ARTIFICIELLE · MAROC"
    },
    sections: {
      aboutTitle: "À propos de moi",
      aboutSubtitle: "Parcours, expertise et vision technologique",
      skillsTitle: "Compétences Techniques",
      skillsSubtitle: "Technologies et frameworks maîtrisés",
      projectsTitle: "Projets Récents",
      projectsSubtitle: "Solutions d'IA et applications développées",
      certificatesTitle: "Certifications & Accréditations",
      certificatesSubtitle: "Diplômes professionnels et spécialisations vérifiées",
      experienceTitle: "Expérience Professionnelle",
      experienceSubtitle: "Historique de mes missions et projets",
      educationTitle: "Formation & Diplômes",
      educationSubtitle: "Mon parcours académique",
      contactTitle: "Me Contacter",
      contactSubtitle: "Une idée de projet ou une opportunité ? Discutons-en !"
    },
    certificates: {
      issuedBy: "Délivré par",
      date: "Date :",
      id: "ID :",
      verify: "Vérifier l'authenticité",
      viewBadge: "Voir le certificat",
      addFirst: "Aucun certificat pour le moment. Ajoutez-en depuis l'espace Admin !"
    },
    projects: {
      all: "Tous",
      liveDemo: "Démo en direct",
      github: "Code Source"
    },
    contact: {
      name: "Nom complet",
      email: "Adresse Email",
      subject: "Sujet",
      message: "Votre message...",
      send: "Envoyer le message",
      successMsg: "Merci ! Votre message a bien été envoyé.",
      infoTitle: "Coordonnées directes"
    },
    assistant: {
      trigger: "Discuter avec mon assistant",
      title: "Assistant IA Virtuel",
      subtitle: "Posez-moi des questions sur mon profil",
      placeholder: "Posez une question (ex: Quels sont tes projets d'IA ?)...",
      greeting: "Bonjour ! Je suis l'assistant virtuel de Hamza. Comment puis-je vous aider ? Vous pouvez me poser des questions sur ses compétences en IA, ses certificats, ses projets ou ses coordonnées.",
      quickQ1: "Quels sont tes projets en IA ?",
      quickQ2: "Quels certificats as-tu ?",
      quickQ3: "Comment te contacter ?"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
      admin: "⚙️ Admin"
    },
    hero: {
      exploreProjects: "Explore projects",
      downloadCV: "Download my CV",
      roleBadge: "● ARTIFICIAL INTELLIGENCE ENGINEER · MOROCCO"
    },
    sections: {
      aboutTitle: "About Me",
      aboutSubtitle: "Background, expertise and engineering vision",
      skillsTitle: "Technical Skills",
      skillsSubtitle: "Technologies and frameworks I work with",
      projectsTitle: "Featured Projects",
      projectsSubtitle: "Applied AI solutions and full-stack software",
      certificatesTitle: "Certifications & Credentials",
      certificatesSubtitle: "Verified professional certificates and specializations",
      experienceTitle: "Work Experience",
      experienceSubtitle: "My career milestones and engineering roles",
      educationTitle: "Education & Degrees",
      educationSubtitle: "My academic background",
      contactTitle: "Get in Touch",
      contactSubtitle: "Have a project or opportunity? Let's connect!"
    },
    certificates: {
      issuedBy: "Issued by",
      date: "Date:",
      id: "Credential ID:",
      verify: "Verify Credential",
      viewBadge: "View Certificate",
      addFirst: "No certificates yet. Add some from the Admin Panel!"
    },
    projects: {
      all: "All",
      liveDemo: "Live Demo",
      github: "Source Code"
    },
    contact: {
      name: "Full Name",
      email: "Email Address",
      subject: "Subject",
      message: "Your message...",
      send: "Send Message",
      successMsg: "Thank you! Your message has been sent successfully.",
      infoTitle: "Direct Contact"
    },
    assistant: {
      trigger: "Chat with my assistant",
      title: "AI Virtual Assistant",
      subtitle: "Ask me anything about my background",
      placeholder: "Ask a question (e.g., What are your AI projects?)...",
      greeting: "Hello! I am Hamza's virtual AI assistant. How can I help you? Feel free to ask about his AI expertise, certificates, projects, or how to contact him.",
      quickQ1: "What are your AI projects?",
      quickQ2: "What certificates do you have?",
      quickQ3: "How can I contact you?"
    }
  }
};

// Initialize Application
async function initApp() {
  applyTheme(currentTheme);
  await loadPortfolioData();
  renderAll();
  setupEventListeners();
  initAssistant();
}

// Load data from server API or localStorage or fallback
async function loadPortfolioData() {
  try {
    const res = await fetch('/api/data');
    if (res.ok) {
      portfolioData = await res.json();
      localStorage.setItem('portfolio_cached_data', JSON.stringify(portfolioData));
      return;
    }
  } catch (err) {
    console.warn('API fetch failed, falling back to cache/default', err);
  }

  const cached = localStorage.getItem('portfolio_cached_data');
  if (cached) {
    try {
      portfolioData = JSON.parse(cached);
      return;
    } catch (e) {}
  }

  if (typeof DEFAULT_PORTFOLIO_DATA !== 'undefined') {
    portfolioData = DEFAULT_PORTFOLIO_DATA;
  }
}

// Render entire UI
function renderAll() {
  if (!portfolioData) return;
  const t = I18N[currentLang];

  renderNav(t);
  renderHero(t);
  renderAbout(t);
  renderSkills(t);
  renderProjects(t);
  renderCertificates(t);
  renderTimeline(t);
  renderContact(t);
  renderFooter(t);
  updateLanguageControls();
}

// Navbar
function renderNav(t) {
  const navContainer = document.getElementById('navbar-container');
  if (!navContainer) return;

  const p = portfolioData.profile || {};
  navContainer.innerHTML = `
    <nav class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
      <div class="glass-card rounded-2xl px-5 py-3.5 flex items-center justify-between border border-slate-800/80 shadow-2xl">
        <!-- Logo -->
        <a href="#home" class="flex items-center gap-3 group">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
            </svg>
          </div>
          <span class="font-bold text-lg tracking-tight text-white group-hover:text-indigo-400 transition-colors">${p.name || 'Portfolio'}</span>
        </a>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a href="#home" class="hover:text-indigo-400 transition-colors">${t.nav.home}</a>
          <a href="#about" class="hover:text-indigo-400 transition-colors">${t.nav.about}</a>
          <a href="#skills" class="hover:text-indigo-400 transition-colors">${t.nav.skills}</a>
          <a href="#projects" class="hover:text-indigo-400 transition-colors">${t.nav.projects}</a>
          <a href="#certificates" class="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
            ${t.nav.certificates}
            <span class="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              ${(portfolioData.certificates || []).length}
            </span>
          </a>
          <a href="#experience" class="hover:text-indigo-400 transition-colors">${t.nav.experience}</a>
          <a href="#education" class="hover:text-indigo-400 transition-colors">${t.nav.education}</a>
          <a href="#contact" class="hover:text-indigo-400 transition-colors">${t.nav.contact}</a>
        </div>

        <!-- Controls (Lang, Theme, Admin) -->
        <div class="flex items-center gap-3">
          <!-- Language Toggle Pill -->
          <div class="flex items-center p-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-semibold">
            <button id="lang-fr" class="px-2.5 py-1 rounded-full transition-all ${currentLang === 'fr' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}">FR</button>
            <button id="lang-en" class="px-2.5 py-1 rounded-full transition-all ${currentLang === 'en' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}">EN</button>
          </div>

          <!-- Theme Toggle Button -->
          <button id="theme-toggle-btn" class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 transition-all" title="Toggle theme">
            <span id="theme-icon">☼</span>
            <span id="theme-label">${currentTheme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>

          <!-- Admin Button -->
          <a href="/admin" class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 shadow-md shadow-indigo-600/20 transition-all hover:scale-105" title="Gestion du portfolio">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span>Admin</span>
          </a>
        </div>
      </div>
    </nav>
  `;
}

// Hero Section (Faithfully matching the user's uploaded screenshot)
function renderHero(t) {
  const heroContainer = document.getElementById('hero-section');
  if (!heroContainer) return;

  const p = portfolioData.profile || {};
  const tagsHtml = (p.heroTags || [])
    .map(tag => `<span class="tech-pill">${tag}</span>`)
    .join('');

  heroContainer.innerHTML = `
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <!-- Left Content -->
        <div class="lg:col-span-7 space-y-7">
          
          <!-- Status / Role Badge with glowing dot -->
          <div class="inline-block">
            <span class="status-badge">
              <span class="relative flex h-2.5 w-2.5">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
              ${p.roleBadge || t.hero.roleBadge}
            </span>
          </div>

          <!-- Massive Title matching screenshot -->
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            ${p.headline || 'I build intelligent systems that serve the real world.'}
          </h1>

          <!-- Subheadline -->
          <p class="text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed font-normal">
            ${p.subheadline || 'Hamza Baadi — applied AI, computer vision, and full-stack development.'}
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a href="#projects" class="px-7 py-3.5 rounded-full font-semibold text-sm bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95">
              ${t.hero.exploreProjects}
            </a>
            <a href="${p.cvUrl || '#'}" target="_blank" class="px-7 py-3.5 rounded-full font-semibold text-sm bg-slate-900/80 text-slate-200 border border-slate-700 hover:border-slate-500 hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              <svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
              ${t.hero.downloadCV}
            </a>
          </div>

          <!-- Tags row matching screenshot -->
          <div class="flex flex-wrap gap-2 pt-2">
            ${tagsHtml}
          </div>

          <!-- Social Icons row -->
          <div class="flex items-center gap-3 pt-2">
            ${p.linkedin ? `
              <a href="${p.linkedin}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" title="LinkedIn">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            ` : ''}
            ${p.github ? `
              <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" title="GitHub">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              </a>
            ` : ''}
            ${p.email ? `
              <a href="mailto:${p.email}" class="social-icon-btn" title="Email">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </a>
            ` : ''}
          </div>
        </div>

        <!-- Right Side: Hero Image Card matching screenshot -->
        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div class="relative group">
            <!-- Subtle back glow -->
            <div class="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-indigo-500/30 to-violet-500/30 blur-xl opacity-50 group-hover:opacity-75 transition duration-500"></div>
            
            <!-- Rounded Card container -->
            <div class="relative w-72 sm:w-84 md:w-96 rounded-[2rem] overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900/90 aspect-[4/5]">
              <img 
                src="${p.avatarUrl || '/images/avatar.jpg'}" 
                alt="${p.name}" 
                class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              
              <div class="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 flex items-center justify-between">
                <div>
                  <p class="text-white font-semibold text-sm">${p.name}</p>
                  <p class="text-indigo-400 text-xs">${p.location || 'Morocco'}</p>
                </div>
                <span class="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  ● Available for Work
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;
}

// About Section
function renderAbout(t) {
  const container = document.getElementById('about-section');
  if (!container) return;

  const p = portfolioData.profile || {};
  const aboutBio = p.about ? (p.about[currentLang] || p.about.fr || '') : '';
  const stats = p.stats || [];

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">${t.sections.aboutTitle}</h2>
        <p class="mt-3 text-slate-400 text-base sm:text-lg">${t.sections.aboutSubtitle}</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 space-y-6">
          <p class="text-slate-300 text-lg leading-relaxed font-light">
            ${aboutBio}
          </p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            ${stats.map(s => `
              <div class="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                <span class="block text-2xl sm:text-3xl font-extrabold text-indigo-400">${s.value}</span>
                <span class="text-xs text-slate-400 mt-1 block font-medium">${s.label}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <div class="glass-card rounded-2xl p-6 border-l-4 border-indigo-500">
            <h4 class="font-bold text-white text-base">Architecture & RAG</h4>
            <p class="text-slate-400 text-sm mt-1">Conception de pipelines Retrieval-Augmented Generation avec embeddings vectoriels et bases de données spécialisées.</p>
          </div>
          <div class="glass-card rounded-2xl p-6 border-l-4 border-violet-500">
            <h4 class="font-bold text-white text-base">Vision par Ordinateur</h4>
            <p class="text-slate-400 text-sm mt-1">Détection en temps réel, segmentation sémantique et suivi avec YOLOv8, PyTorch et OpenCV.</p>
          </div>
          <div class="glass-card rounded-2xl p-6 border-l-4 border-sky-500">
            <h4 class="font-bold text-white text-base">Développement Full Stack</h4>
            <p class="text-slate-400 text-sm mt-1">Applications scalables avec React, Node.js, FastAPI, Docker et intégrations micro-services.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Skills Section
function renderSkills(t) {
  const container = document.getElementById('skills-section');
  if (!container) return;

  const skillsData = portfolioData.skills || {};
  const categories = Object.keys(skillsData);

  let cardsHtml = categories.map(cat => {
    const list = skillsData[cat] || [];
    const itemsHtml = list.map(item => `
      <div class="space-y-1.5">
        <div class="flex justify-between text-xs font-semibold">
          <span class="text-slate-300">${item.name}</span>
          <span class="text-indigo-400 font-mono">${item.level}%</span>
        </div>
        <div class="w-full bg-slate-800/80 rounded-full h-2 overflow-hidden">
          <div class="bg-gradient-to-r from-indigo-500 to-violet-500 h-2 rounded-full transition-all duration-1000" style="width: ${item.level}%"></div>
        </div>
      </div>
    `).join('');

    return `
      <div class="glass-card rounded-3xl p-7 space-y-6">
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
          ${cat}
        </h3>
        <div class="space-y-4">
          ${itemsHtml}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">${t.sections.skillsTitle}</h2>
        <p class="mt-3 text-slate-400 text-base sm:text-lg">${t.sections.skillsSubtitle}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${cardsHtml}
      </div>
    </div>
  `;
}

// Projects Section
function renderProjects(t) {
  const container = document.getElementById('projects-section');
  if (!container) return;

  const projects = portfolioData.projects || [];

  const cardsHtml = projects.map(proj => `
    <div class="glass-card rounded-3xl overflow-hidden flex flex-col group border border-slate-800/80">
      <div class="relative h-52 w-full overflow-hidden bg-slate-900">
        <img 
          src="${proj.image}" 
          alt="${proj.title}" 
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onerror="this.src='https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
        <span class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-600/80 text-white backdrop-blur-md">
          ${proj.category || 'AI / Full Stack'}
        </span>
      </div>

      <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div class="space-y-3">
          <h3 class="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
            ${proj.title}
          </h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            ${proj.description}
          </p>
          <div class="flex flex-wrap gap-1.5 pt-1">
            ${(proj.tags || []).map(tag => `
              <span class="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-800/90 text-indigo-300 border border-slate-700/60 font-mono">
                ${tag}
              </span>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
          ${proj.demoUrl && proj.demoUrl !== '#' ? `
            <a href="${proj.demoUrl}" target="_blank" class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5">
              <span>${t.projects.liveDemo}</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          ` : '<span></span>'}
          
          ${proj.githubUrl ? `
            <a href="${proj.githubUrl}" target="_blank" class="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 transition-all">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              <span>${t.projects.github}</span>
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">${t.sections.projectsTitle}</h2>
          <p class="mt-3 text-slate-400 text-base sm:text-lg">${t.sections.projectsSubtitle}</p>
        </div>
        <a href="/admin#tab-projects" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          <span>Ajouter un projet</span>
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${cardsHtml}
      </div>
    </div>
  `;
}

// Certificates Section (Requested specifically by USER!)
function renderCertificates(t) {
  const container = document.getElementById('certificates-section');
  if (!container) return;

  const certs = portfolioData.certificates || [];

  let contentHtml = '';
  if (certs.length === 0) {
    contentHtml = `
      <div class="glass-card rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
        </div>
        <p class="text-slate-400 text-sm">${t.certificates.addFirst}</p>
        <a href="/admin#tab-certificates" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500">
          Ouvrir l'Admin pour ajouter un certificat
        </a>
      </div>
    `;
  } else {
    contentHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        ${certs.map(cert => `
          <div class="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-slate-800/80 group hover:border-indigo-500/40">
            <div class="space-y-4">
              <div class="flex items-start justify-between gap-4">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 flex-shrink-0">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                  </svg>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  ${cert.category || 'Accréditation'}
                </span>
              </div>

              <div>
                <h3 class="text-lg sm:text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  ${cert.title}
                </h3>
                <p class="text-sm font-semibold text-indigo-300/90 mt-1 flex items-center gap-1.5">
                  <span>${t.certificates.issuedBy}</span>
                  <span class="text-white">${cert.issuer}</span>
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-400 pt-1">
                ${cert.issueDate ? `
                  <div class="flex items-center gap-1">
                    <svg class="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    <span>${cert.issueDate}</span>
                  </div>
                ` : ''}
                ${cert.credentialId ? `
                  <div class="flex items-center gap-1 font-mono">
                    <span class="text-slate-500">${t.certificates.id}</span>
                    <span class="text-slate-300">${cert.credentialId}</span>
                  </div>
                ` : ''}
              </div>

              ${(cert.skills && cert.skills.length > 0) ? `
                <div class="flex flex-wrap gap-1.5 pt-2">
                  ${cert.skills.map(sk => `
                    <span class="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-900/80 text-slate-300 border border-slate-800">
                      ${sk}
                    </span>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <div class="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                Vérifié
              </span>
              ${cert.credentialUrl ? `
                <a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5">
                  <span>${t.certificates.verify}</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                </a>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">${t.sections.certificatesTitle}</h2>
          <p class="mt-3 text-slate-400 text-base sm:text-lg">${t.sections.certificatesSubtitle}</p>
        </div>
        <a href="/admin#tab-certificates" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          <span>Gérer / Ajouter un certificat</span>
        </a>
      </div>

      ${contentHtml}
    </div>
  `;
}

// Experience and Education Timeline
function renderTimeline(t) {
  const expContainer = document.getElementById('experience-section');
  const eduContainer = document.getElementById('education-section');

  const exps = portfolioData.experiences || [];
  const edus = portfolioData.education || [];

  if (expContainer) {
    expContainer.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">${t.sections.experienceTitle}</h2>
          <p class="mt-3 text-slate-400 text-base sm:text-lg">${t.sections.experienceSubtitle}</p>
        </div>

        <div class="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-indigo-500/20">
          ${exps.map(item => `
            <div class="relative pl-12 group">
              <div class="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-indigo-500 border-4 border-slate-900 group-hover:scale-125 transition-transform"></div>
              <div class="glass-card rounded-2xl p-6 sm:p-7 space-y-2">
                <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono">
                  ${item.period}
                </span>
                <h3 class="text-lg font-bold text-white">${item.role}</h3>
                <p class="text-sm font-semibold text-slate-300">${item.company} · <span class="text-slate-500">${item.location}</span></p>
                <p class="text-slate-400 text-sm leading-relaxed pt-2">${item.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (eduContainer) {
    eduContainer.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">${t.sections.educationTitle}</h2>
          <p class="mt-3 text-slate-400 text-base sm:text-lg">${t.sections.educationSubtitle}</p>
        </div>

        <div class="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-violet-500/20">
          ${edus.map(item => `
            <div class="relative pl-12 group">
              <div class="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-violet-500 border-4 border-slate-900 group-hover:scale-125 transition-transform"></div>
              <div class="glass-card rounded-2xl p-6 sm:p-7 space-y-2">
                <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20 font-mono">
                  ${item.period}
                </span>
                <h3 class="text-lg font-bold text-white">${item.degree}</h3>
                <p class="text-sm font-semibold text-slate-300">${item.institution}</p>
                <p class="text-slate-400 text-sm leading-relaxed pt-2">${item.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}

// Contact Section
function renderContact(t) {
  const container = document.getElementById('contact-section');
  if (!container) return;

  const p = portfolioData.profile || {};

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-800/60">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">${t.sections.contactTitle}</h2>
        <p class="mt-3 text-slate-400 text-base sm:text-lg">${t.sections.contactSubtitle}</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <!-- Info Column -->
        <div class="lg:col-span-5 space-y-6">
          <div class="glass-card rounded-3xl p-8 space-y-6">
            <h3 class="text-xl font-bold text-white">${t.contact.infoTitle}</h3>
            
            <div class="space-y-4">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <p class="text-xs text-slate-400">Email</p>
                  <a href="mailto:${p.email || 'baadi.hamza.dev@gmail.com'}" class="text-white font-medium hover:text-indigo-400 transition-colors">
                    ${p.email || 'baadi.hamza.dev@gmail.com'}
                  </a>
                </div>
              </div>

              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <p class="text-xs text-slate-400">Localisation</p>
                  <p class="text-white font-medium">${p.location || 'Casablanca, Maroc'}</p>
                </div>
              </div>
            </div>

            <div class="pt-4 border-t border-slate-800">
              <p class="text-xs text-slate-400 mb-3">Réseaux professionnels</p>
              <div class="flex gap-3">
                ${p.linkedin ? `<a href="${p.linkedin}" target="_blank" class="social-icon-btn"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>` : ''}
                ${p.github ? `<a href="${p.github}" target="_blank" class="social-icon-btn"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg></a>` : ''}
              </div>
            </div>
          </div>
        </div>

        <!-- Form Column -->
        <div class="lg:col-span-7">
          <form id="contact-form" class="glass-card rounded-3xl p-8 sm:p-10 space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-2">${t.contact.name}</label>
                <input type="text" required placeholder="Votre nom" class="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-300 mb-2">${t.contact.email}</label>
                <input type="email" required placeholder="votre.email@domaine.com" class="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">${t.contact.subject}</label>
              <input type="text" required placeholder="Sujet de votre message" class="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all" />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">${t.contact.message}</label>
              <textarea rows="4" required placeholder="Décrivez votre projet..." class="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"></textarea>
            </div>

            <button type="submit" class="w-full py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.01]">
              ${t.contact.send}
            </button>
            <div id="contact-alert" class="hidden p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs text-center font-medium"></div>
          </form>
        </div>

      </div>
    </div>
  `;
}

// Footer
function renderFooter(t) {
  const container = document.getElementById('footer-container');
  if (!container) return;

  const p = portfolioData.profile || {};
  const year = new Date().getFullYear();

  container.innerHTML = `
    <footer class="border-t border-slate-800/80 bg-slate-950/80 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>© ${year} ${p.name || 'Hamza Baadi'}. Tous droits réservés.</p>
        <div class="flex items-center gap-6">
          <a href="#home" class="hover:text-white transition-colors">${t.nav.home}</a>
          <a href="#projects" class="hover:text-white transition-colors">${t.nav.projects}</a>
          <a href="#certificates" class="hover:text-white transition-colors">${t.nav.certificates}</a>
          <a href="/admin" class="text-indigo-400 hover:underline">Espace Admin</a>
        </div>
      </div>
    </footer>
  `;
}

// Interactive Virtual Assistant (Matches "Chat with my assistant" pill on bottom right!)
function initAssistant() {
  const t = I18N[currentLang].assistant;
  let assistantEl = document.getElementById('assistant-widget');
  
  if (!assistantEl) {
    assistantEl = document.createElement('div');
    assistantEl.id = 'assistant-widget';
    document.body.appendChild(assistantEl);
  }

  assistantEl.innerHTML = `
    <!-- Floating Trigger Pill matching screenshot -->
    <button id="assistant-toggle-btn" class="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-5 py-3 rounded-full bg-slate-900/90 text-white border border-indigo-500/40 shadow-2xl backdrop-blur-md hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 group">
      <span class="relative flex h-3 w-3">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
      </span>
      <svg class="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
      <span class="text-xs font-semibold tracking-wide">${t.trigger}</span>
    </button>

    <!-- Chat Drawer Dialog -->
    <div id="assistant-dialog" class="chat-drawer hidden fixed bottom-20 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] rounded-3xl bg-slate-950/95 border border-slate-800 shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden">
      <!-- Header -->
      <div class="p-4 bg-gradient-to-r from-indigo-950/60 to-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            IA
          </div>
          <div>
            <h4 class="text-xs font-bold text-white">${t.title}</h4>
            <p class="text-[10px] text-emerald-400 flex items-center gap-1">● En ligne</p>
          </div>
        </div>
        <button id="assistant-close-btn" class="w-7 h-7 rounded-full bg-slate-900 text-slate-400 hover:text-white flex items-center justify-center">✕</button>
      </div>

      <!-- Messages container -->
      <div id="chat-messages" class="p-4 h-72 overflow-y-auto space-y-3 text-xs">
        <div class="p-3 rounded-2xl bg-indigo-600/20 text-slate-200 border border-indigo-500/30 max-w-[85%]">
          ${t.greeting}
        </div>
        <div class="flex flex-col gap-1.5 pt-2">
          <button class="chat-quick-btn text-left p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-800">${t.quickQ1}</button>
          <button class="chat-quick-btn text-left p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-800">${t.quickQ2}</button>
          <button class="chat-quick-btn text-left p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-800">${t.quickQ3}</button>
        </div>
      </div>

      <!-- Input box -->
      <form id="chat-form" class="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
        <input id="chat-input" type="text" placeholder="${t.placeholder}" class="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500" />
        <button type="submit" class="w-8 h-8 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center text-xs">➤</button>
      </form>
    </div>
  `;

  const toggleBtn = document.getElementById('assistant-toggle-btn');
  const dialog = document.getElementById('assistant-dialog');
  const closeBtn = document.getElementById('assistant-close-btn');

  toggleBtn.onclick = () => {
    dialog.classList.toggle('hidden');
  };
  closeBtn.onclick = () => {
    dialog.classList.add('hidden');
  };

  // Quick answers handling
  document.querySelectorAll('.chat-quick-btn').forEach(btn => {
    btn.onclick = () => {
      sendChatMessage(btn.textContent);
    };
  });

  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  chatForm.onsubmit = (e) => {
    e.preventDefault();
    const val = chatInput.value.trim();
    if (!val) return;
    chatInput.value = '';
    sendChatMessage(val);
  };
}

function sendChatMessage(text) {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  // Add user message
  const userMsg = document.createElement('div');
  userMsg.className = 'p-3 rounded-2xl bg-slate-800 text-white ml-auto max-w-[85%] text-right';
  userMsg.textContent = text;
  container.appendChild(userMsg);

  // Generate bot answer
  const botMsg = document.createElement('div');
  botMsg.className = 'p-3 rounded-2xl bg-indigo-600/20 text-slate-200 border border-indigo-500/30 max-w-[85%]';
  botMsg.innerHTML = generateAssistantReply(text);
  container.appendChild(botMsg);

  container.scrollTop = container.scrollHeight;
}

function generateAssistantReply(query) {
  const q = query.toLowerCase();
  const certs = portfolioData.certificates || [];
  const projs = portfolioData.projects || [];
  const p = portfolioData.profile || {};

  if (q.includes('projet') || q.includes('project')) {
    const list = projs.map(p => `• <b>${p.title}</b> (${p.category})`).join('<br>');
    return `Voici quelques-uns des projets majeurs de Hamza :<br><br>${list}<br><br>Vous pouvez les explorer plus haut dans la section Projets !`;
  }
  if (q.includes('certificat') || q.includes('certif') || q.includes('diplome')) {
    const list = certs.map(c => `• <b>${c.title}</b> délivré par ${c.issuer}`).join('<br>');
    return `Hamza possède ${certs.length} certifications majeures :<br><br>${list}<br><br>Toutes vérifiables dans la section Certificats.`;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('joindre')) {
    return `Vous pouvez joindre Hamza par email à <a href="mailto:${p.email}" class="text-indigo-400 underline">${p.email}</a> ou sur son profil <a href="${p.linkedin}" target="_blank" class="text-indigo-400 underline">LinkedIn</a>.`;
  }
  if (q.includes('ia') || q.includes('competence') || q.includes('skill')) {
    return `Hamza est spécialisé en Intelligence Artificielle (Deep Learning, Vision par Ordinateur avec YOLO/OpenCV, LLMs & RAG avec LangChain) et en développement Full Stack (React, FastAPI, Docker).`;
  }
  return `Merci pour votre question ! Hamza est disponible pour des opportunités en CDI, CDD ou missions Freelance en IA et Full Stack. Vous pouvez lui envoyer un message via le formulaire de contact ou consulter son CV !`;
}

// Event Listeners (Theme, Lang, Contact form)
function setupEventListeners() {
  // Lang buttons
  const btnFr = document.getElementById('lang-fr');
  const btnEn = document.getElementById('lang-en');
  if (btnFr) {
    btnFr.onclick = () => {
      currentLang = 'fr';
      localStorage.setItem('portfolio_lang', 'fr');
      renderAll();
    };
  }
  if (btnEn) {
    btnEn.onclick = () => {
      currentLang = 'en';
      localStorage.setItem('portfolio_lang', 'en');
      renderAll();
    };
  }

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.onclick = () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolio_theme', currentTheme);
      applyTheme(currentTheme);
      updateLanguageControls();
    };
  }

  // Contact form submit
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.onsubmit = (e) => {
      e.preventDefault();
      const alertBox = document.getElementById('contact-alert');
      alertBox.textContent = I18N[currentLang].contact.successMsg;
      alertBox.classList.remove('hidden');
      contactForm.reset();
      setTimeout(() => alertBox.classList.add('hidden'), 5000);
    };
  }
}

function applyTheme(theme) {
  if (theme === 'light') {
    document.documentElement.classList.add('light');
  } else {
    document.documentElement.classList.remove('light');
  }
}

function updateLanguageControls() {
  const themeLabel = document.getElementById('theme-label');
  const themeIcon = document.getElementById('theme-icon');
  if (themeLabel) {
    themeLabel.textContent = currentTheme === 'dark' ? 'Light mode' : 'Dark mode';
  }
  if (themeIcon) {
    themeIcon.textContent = currentTheme === 'dark' ? '☼' : '🌙';
  }
}

// Start on DOM ready
document.addEventListener('DOMContentLoaded', initApp);
