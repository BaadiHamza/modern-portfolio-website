// Admin Dashboard Management Engine
let adminData = null;
let activeTab = 'certificates';

async function initAdmin() {
  await loadAdminData();
  setupAdminNavigation();
  renderActiveTab();
  setupGlobalActions();
}

async function loadAdminData() {
  try {
    const res = await fetch('/api/data');
    if (res.ok) {
      adminData = await res.json();
      return;
    }
  } catch (e) {
    console.warn('Could not fetch from server API:', e);
  }

  const cached = localStorage.getItem('portfolio_cached_data');
  if (cached) {
    adminData = JSON.parse(cached);
  } else if (typeof DEFAULT_PORTFOLIO_DATA !== 'undefined') {
    adminData = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
  }
}

async function saveAdminData() {
  localStorage.setItem('portfolio_cached_data', JSON.stringify(adminData));
  try {
    const res = await fetch('/api/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(adminData)
    });
    if (res.ok) {
      showToast('Modifications enregistrées avec succès sur le serveur !', 'success');
      return true;
    }
  } catch (e) {
    console.warn('Server save failed, saved in localStorage:', e);
    showToast('Enregistré dans le navigateur (localStorage)', 'info');
  }
  return true;
}

function setupAdminNavigation() {
  // Listen to hash changes or tab clicks
  const hash = window.location.hash.replace('#tab-', '');
  if (hash && ['certificates', 'projects', 'profile', 'json'].includes(hash)) {
    activeTab = hash;
  }

  document.querySelectorAll('.admin-nav-item').forEach(btn => {
    btn.onclick = () => {
      activeTab = btn.dataset.tab;
      window.location.hash = `tab-${activeTab}`;
      updateNavHighlight();
      renderActiveTab();
    };
  });

  updateNavHighlight();
}

function updateNavHighlight() {
  document.querySelectorAll('.admin-nav-item').forEach(btn => {
    if (btn.dataset.tab === activeTab) {
      btn.className = 'admin-nav-item flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 transition-all';
    } else {
      btn.className = 'admin-nav-item flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm text-slate-400 hover:text-white hover:bg-slate-900 transition-all';
    }
  });
}

function renderActiveTab() {
  const contentArea = document.getElementById('admin-content-area');
  if (!contentArea) return;

  if (activeTab === 'certificates') {
    renderCertificatesTab(contentArea);
  } else if (activeTab === 'projects') {
    renderProjectsTab(contentArea);
  } else if (activeTab === 'profile') {
    renderProfileTab(contentArea);
  } else if (activeTab === 'json') {
    renderJsonTab(contentArea);
  }
}

// ==========================================
// 1. CERTIFICATES TAB (The main user requirement)
// ==========================================
function renderCertificatesTab(container) {
  const certs = adminData.certificates || [];

  container.innerHTML = `
    <div class="space-y-8">
      
      <!-- Top header bar -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <span>Gestion des Certificats</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              ${certs.length} certificats
            </span>
          </h2>
          <p class="text-sm text-slate-400 mt-1">Ajoutez, modifiez ou supprimez vos certifications et diplômes vérifiables.</p>
        </div>
        <button id="btn-show-add-cert" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          <span>Ajouter un nouveau certificat</span>
        </button>
      </div>

      <!-- Add / Edit Certificate Form Modal/Box -->
      <div id="cert-form-box" class="glass-card rounded-2xl p-6 sm:p-8 border border-indigo-500/30 hidden">
        <h3 id="cert-form-title" class="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
          <span>Nouveau Certificat</span>
        </h3>
        
        <form id="certificate-form" class="space-y-5">
          <input type="hidden" id="cert-id" />
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Titre du Certificat *</label>
              <input type="text" id="cert-title" required placeholder="Ex: Deep Learning Specialization" class="admin-input" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Organisme Émetteur *</label>
              <input type="text" id="cert-issuer" required placeholder="Ex: DeepLearning.AI, Coursera, Stanford, AWS..." class="admin-input" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Catégorie</label>
              <input type="text" id="cert-category" placeholder="Ex: AI & Deep Learning" class="admin-input" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Date d'obtention</label>
              <input type="text" id="cert-date" placeholder="Ex: Janvier 2024" class="admin-input" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">ID du Certificat (Optionnel)</label>
              <input type="text" id="cert-credential-id" placeholder="Ex: DLS-AI-94821" class="admin-input font-mono" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Lien de vérification en ligne (URL)</label>
              <input type="url" id="cert-url" placeholder="https://coursera.org/verify/..." class="admin-input" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Compétences associées (séparées par des virgules)</label>
              <input type="text" id="cert-skills" placeholder="Ex: PyTorch, CNN, Computer Vision, Transformers" class="admin-input" />
            </div>
          </div>

          <div class="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button type="button" id="btn-cancel-cert" class="px-5 py-2.5 rounded-xl text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors">
              Annuler
            </button>
            <button type="submit" class="px-6 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all">
              💾 Enregistrer le certificat
            </button>
          </div>
        </form>
      </div>

      <!-- Certificates List Table / Cards -->
      <div class="space-y-4">
        ${certs.length === 0 ? `
          <div class="glass-card rounded-2xl p-12 text-center text-slate-400">
            Aucun certificat enregistré pour le moment. Cliquez sur "Ajouter un nouveau certificat" ci-dessus.
          </div>
        ` : certs.map((c, idx) => `
          <div class="glass-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800/80 hover:border-slate-700">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold flex-shrink-0">
                #${idx + 1}
              </div>
              <div>
                <h4 class="font-bold text-white text-base">${c.title}</h4>
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 mt-0.5">
                  <span class="text-indigo-400 font-medium">${c.issuer}</span>
                  <span>•</span>
                  <span>${c.issueDate || 'Date non spécifiée'}</span>
                  ${c.credentialId ? `<span>• ID: <span class="font-mono text-slate-300">${c.credentialId}</span></span>` : ''}
                </div>
              </div>
            </div>

            <div class="flex items-center gap-2 self-end sm:self-center">
              ${c.credentialUrl ? `
                <a href="${c.credentialUrl}" target="_blank" class="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white" title="Tester le lien de vérification">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                </a>
              ` : ''}
              <button onclick="editCertificate('${c.id}')" class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all">
                Modifier
              </button>
              <button onclick="deleteCertificate('${c.id}')" class="px-3.5 py-2 rounded-lg text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600 hover:text-white transition-all">
                Supprimer
              </button>
            </div>
          </div>
        `).join('')}
      </div>

    </div>
  `;

  // Attach event handlers for Certificate form
  const showBtn = document.getElementById('btn-show-add-cert');
  const cancelBtn = document.getElementById('btn-cancel-cert');
  const formBox = document.getElementById('cert-form-box');
  const form = document.getElementById('certificate-form');

  showBtn.onclick = () => {
    form.reset();
    document.getElementById('cert-id').value = '';
    document.getElementById('cert-form-title').innerText = 'Ajouter un nouveau certificat';
    formBox.classList.remove('hidden');
    formBox.scrollIntoView({ behavior: 'smooth' });
  };

  cancelBtn.onclick = () => {
    formBox.classList.add('hidden');
  };

  form.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('cert-id').value || `cert-${Date.now()}`;
    const skillsStr = document.getElementById('cert-skills').value;
    const skillsList = skillsStr ? skillsStr.split(',').map(s => s.trim()).filter(Boolean) : [];

    const newCert = {
      id: id,
      title: document.getElementById('cert-title').value.trim(),
      issuer: document.getElementById('cert-issuer').value.trim(),
      category: document.getElementById('cert-category').value.trim() || 'Accréditation',
      issueDate: document.getElementById('cert-date').value.trim(),
      credentialId: document.getElementById('cert-credential-id').value.trim(),
      credentialUrl: document.getElementById('cert-url').value.trim(),
      skills: skillsList
    };

    if (!adminData.certificates) adminData.certificates = [];
    const existingIndex = adminData.certificates.findIndex(c => c.id === id);
    if (existingIndex !== -1) {
      adminData.certificates[existingIndex] = newCert;
    } else {
      adminData.certificates.unshift(newCert);
    }

    await saveAdminData();
    renderCertificatesTab(container);
  };
}

// Global functions for inline HTML actions
window.deleteCertificate = async function(id) {
  if (!confirm('Êtes-vous sûr de vouloir supprimer ce certificat ?')) return;
  adminData.certificates = (adminData.certificates || []).filter(c => c.id !== id);
  await saveAdminData();
  renderActiveTab();
};

window.editCertificate = function(id) {
  const cert = (adminData.certificates || []).find(c => c.id === id);
  if (!cert) return;

  const formBox = document.getElementById('cert-form-box');
  formBox.classList.remove('hidden');
  document.getElementById('cert-form-title').innerText = 'Modifier le certificat';
  document.getElementById('cert-id').value = cert.id;
  document.getElementById('cert-title').value = cert.title || '';
  document.getElementById('cert-issuer').value = cert.issuer || '';
  document.getElementById('cert-category').value = cert.category || '';
  document.getElementById('cert-date').value = cert.issueDate || '';
  document.getElementById('cert-credential-id').value = cert.credentialId || '';
  document.getElementById('cert-url').value = cert.credentialUrl || '';
  document.getElementById('cert-skills').value = (cert.skills || []).join(', ');
  formBox.scrollIntoView({ behavior: 'smooth' });
};

// ==========================================
// 2. PROJECTS TAB
// ==========================================
function renderProjectsTab(container) {
  const projs = adminData.projects || [];

  container.innerHTML = `
    <div class="space-y-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h2 class="text-2xl font-bold text-white flex items-center gap-3">
            <span>Gestion des Projets</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              ${projs.length} projets
            </span>
          </h2>
          <p class="text-sm text-slate-400 mt-1">Ajoutez ou modifiez vos projets d'intelligence artificielle et applications.</p>
        </div>
        <button id="btn-show-add-proj" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          <span>Ajouter un projet</span>
        </button>
      </div>

      <!-- Add/Edit Project Form -->
      <div id="proj-form-box" class="glass-card rounded-2xl p-6 sm:p-8 border border-indigo-500/30 hidden">
        <h3 id="proj-form-title" class="text-lg font-bold text-white mb-6">Nouveau Projet</h3>
        <form id="project-form" class="space-y-5">
          <input type="hidden" id="proj-id" />
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Titre du Projet *</label>
              <input type="text" id="proj-title" required placeholder="Ex: Smart Parking AI" class="admin-input" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Catégorie</label>
              <input type="text" id="proj-category" placeholder="Ex: Computer Vision / Full Stack" class="admin-input" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">Description</label>
            <textarea id="proj-desc" rows="3" class="admin-input" placeholder="Décrivez les fonctionnalités et impacts du projet..."></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Tags / Technologies (séparées par virgules)</label>
              <input type="text" id="proj-tags" placeholder="Python, PyTorch, React, Docker" class="admin-input" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Lien Démo (Optionnel)</label>
              <input type="url" id="proj-demo" placeholder="https://..." class="admin-input" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">Lien GitHub (Optionnel)</label>
              <input type="url" id="proj-github" placeholder="https://github.com/..." class="admin-input" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">Image du projet (URL)</label>
            <input type="text" id="proj-image" placeholder="https://images.unsplash.com/..." class="admin-input" />
          </div>

          <div class="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button type="button" id="btn-cancel-proj" class="px-5 py-2.5 rounded-xl text-xs font-medium bg-slate-800 text-slate-300">Annuler</button>
            <button type="submit" class="px-6 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white">💾 Enregistrer le projet</button>
          </div>
        </form>
      </div>

      <!-- Projects List -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        ${projs.map(p => `
          <div class="glass-card rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <span class="text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md">${p.category}</span>
              <h4 class="font-bold text-white text-lg">${p.title}</h4>
              <p class="text-xs text-slate-400 line-clamp-3">${p.description}</p>
              <div class="flex flex-wrap gap-1 pt-1">
                ${(p.tags || []).map(t => `<span class="text-[10px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded border border-slate-800">${t}</span>`).join('')}
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button onclick="editProject('${p.id}')" class="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">Modifier</button>
              <button onclick="deleteProject('${p.id}')" class="px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-500/20 text-rose-300 border border-rose-500/30">Supprimer</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const showBtn = document.getElementById('btn-show-add-proj');
  const cancelBtn = document.getElementById('btn-cancel-proj');
  const formBox = document.getElementById('proj-form-box');
  const form = document.getElementById('project-form');

  showBtn.onclick = () => {
    form.reset();
    document.getElementById('proj-id').value = '';
    formBox.classList.remove('hidden');
    formBox.scrollIntoView({ behavior: 'smooth' });
  };
  cancelBtn.onclick = () => formBox.classList.add('hidden');

  form.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('proj-id').value || `proj-${Date.now()}`;
    const tagsStr = document.getElementById('proj-tags').value;
    const tagsList = tagsStr ? tagsStr.split(',').map(s => s.trim()).filter(Boolean) : [];

    const newProj = {
      id: id,
      title: document.getElementById('proj-title').value.trim(),
      category: document.getElementById('proj-category').value.trim() || 'General',
      description: document.getElementById('proj-desc').value.trim(),
      tags: tagsList,
      demoUrl: document.getElementById('proj-demo').value.trim(),
      githubUrl: document.getElementById('proj-github').value.trim(),
      image: document.getElementById('proj-image').value.trim() || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
    };

    if (!adminData.projects) adminData.projects = [];
    const existingIndex = adminData.projects.findIndex(p => p.id === id);
    if (existingIndex !== -1) {
      adminData.projects[existingIndex] = newProj;
    } else {
      adminData.projects.unshift(newProj);
    }

    await saveAdminData();
    renderProjectsTab(container);
  };
}

window.deleteProject = async function(id) {
  if (!confirm('Supprimer ce projet ?')) return;
  adminData.projects = (adminData.projects || []).filter(p => p.id !== id);
  await saveAdminData();
  renderActiveTab();
};

window.editProject = function(id) {
  const p = (adminData.projects || []).find(x => x.id === id);
  if (!p) return;
  const formBox = document.getElementById('proj-form-box');
  formBox.classList.remove('hidden');
  document.getElementById('proj-id').value = p.id;
  document.getElementById('proj-title').value = p.title || '';
  document.getElementById('proj-category').value = p.category || '';
  document.getElementById('proj-desc').value = p.description || '';
  document.getElementById('proj-tags').value = (p.tags || []).join(', ');
  document.getElementById('proj-demo').value = p.demoUrl || '';
  document.getElementById('proj-github').value = p.githubUrl || '';
  document.getElementById('proj-image').value = p.image || '';
  formBox.scrollIntoView({ behavior: 'smooth' });
};

// ==========================================
// 3. PROFILE & HERO TAB
// ==========================================
function renderProfileTab(container) {
  const p = adminData.profile || {};

  container.innerHTML = `
    <div class="space-y-8">
      <div class="pb-6 border-b border-slate-800">
        <h2 class="text-2xl font-bold text-white">Profil & Section Hero</h2>
        <p class="text-sm text-slate-400 mt-1">Personnalisez votre nom, slogan, liens de contact et photo de profil.</p>
      </div>

      <form id="profile-form" class="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">Nom Complet</label>
            <input type="text" id="prof-name" value="${p.name || ''}" class="admin-input" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">Badge Hero (En-tête)</label>
            <input type="text" id="prof-role-badge" value="${p.roleBadge || ''}" class="admin-input" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-2">Titre Principal (Headline Hero)</label>
          <input type="text" id="prof-headline" value="${p.headline || ''}" class="admin-input text-lg font-bold" />
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-2">Sous-titre (Subheadline)</label>
          <input type="text" id="prof-subheadline" value="${p.subheadline || ''}" class="admin-input" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">Email</label>
            <input type="email" id="prof-email" value="${p.email || ''}" class="admin-input" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">LinkedIn URL</label>
            <input type="url" id="prof-linkedin" value="${p.linkedin || ''}" class="admin-input" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">GitHub URL</label>
            <input type="url" id="prof-github" value="${p.github || ''}" class="admin-input" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">Photo de profil (URL ou chemin)</label>
            <input type="text" id="prof-avatar" value="${p.avatarUrl || ''}" class="admin-input" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-2">Lien Téléchargement CV (URL)</label>
            <input type="text" id="prof-cv" value="${p.cvUrl || ''}" class="admin-input" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-300 mb-2">Tags Hero (séparés par virgules)</label>
          <input type="text" id="prof-hero-tags" value="${(p.heroTags || []).join(', ')}" class="admin-input" />
        </div>

        <div class="pt-4 border-t border-slate-800 flex justify-end">
          <button type="submit" class="px-7 py-3 rounded-xl font-semibold text-xs bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all">
            💾 Enregistrer le profil
          </button>
        </div>
      </form>
    </div>
  `;

  document.getElementById('profile-form').onsubmit = async (e) => {
    e.preventDefault();
    if (!adminData.profile) adminData.profile = {};

    adminData.profile.name = document.getElementById('prof-name').value.trim();
    adminData.profile.roleBadge = document.getElementById('prof-role-badge').value.trim();
    adminData.profile.headline = document.getElementById('prof-headline').value.trim();
    adminData.profile.subheadline = document.getElementById('prof-subheadline').value.trim();
    adminData.profile.email = document.getElementById('prof-email').value.trim();
    adminData.profile.linkedin = document.getElementById('prof-linkedin').value.trim();
    adminData.profile.github = document.getElementById('prof-github').value.trim();
    adminData.profile.avatarUrl = document.getElementById('prof-avatar').value.trim();
    adminData.profile.cvUrl = document.getElementById('prof-cv').value.trim();

    const heroTagsStr = document.getElementById('prof-hero-tags').value;
    adminData.profile.heroTags = heroTagsStr ? heroTagsStr.split(',').map(s => s.trim()).filter(Boolean) : [];

    await saveAdminData();
    renderProfileTab(container);
  };
}

// ==========================================
// 4. JSON EXPORT / IMPORT TAB
// ==========================================
function renderJsonTab(container) {
  const jsonStr = JSON.stringify(adminData, null, 2);

  container.innerHTML = `
    <div class="space-y-8">
      <div class="pb-6 border-b border-slate-800">
        <h2 class="text-2xl font-bold text-white">Sauvegarde & Exportation JSON</h2>
        <p class="text-sm text-slate-400 mt-1">Exportez, inspectez ou restaurez l'intégralité des données de votre portfolio.</p>
      </div>

      <div class="glass-card rounded-2xl p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <button id="btn-download-json" class="px-5 py-2.5 rounded-xl font-semibold text-xs bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
            <span>Télécharger le fichier data.json</span>
          </button>

          <label class="px-5 py-2.5 rounded-xl font-semibold text-xs bg-slate-800 hover:bg-slate-700 text-white cursor-pointer flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l4-4m0 0l4 4m-4-4v12"/></svg>
            <span>Restaurer depuis un fichier JSON</span>
            <input type="file" id="import-json-file" accept=".json" class="hidden" />
          </label>
        </div>

        <textarea id="json-editor-area" rows="18" class="w-full p-4 rounded-xl bg-slate-950 font-mono text-xs text-indigo-300 border border-slate-800 focus:outline-none focus:border-indigo-500 leading-relaxed">${jsonStr}</textarea>

        <div class="flex justify-end">
          <button id="btn-save-raw-json" class="px-6 py-2.5 rounded-xl font-semibold text-xs bg-indigo-600 text-white">
            Appliquer les modifications JSON
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-download-json').onclick = () => {
    const blob = new Blob([JSON.stringify(adminData, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `portfolio-data-${Date.now()}.json`;
    a.click();
  };

  document.getElementById('import-json-file').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        adminData = parsed;
        await saveAdminData();
        renderActiveTab();
        showToast('Données importées avec succès !', 'success');
      } catch (err) {
        showToast('Fichier JSON invalide', 'error');
      }
    };
    reader.readAsText(file);
  };

  document.getElementById('btn-save-raw-json').onclick = async () => {
    try {
      const parsed = JSON.parse(document.getElementById('json-editor-area').value);
      adminData = parsed;
      await saveAdminData();
      showToast('JSON appliqué et sauvegardé !', 'success');
    } catch (err) {
      showToast('Erreur dans le format JSON : ' + err.message, 'error');
    }
  };
}

// Global actions & Toast Notifications
function setupGlobalActions() {
  const saveAllBtn = document.getElementById('admin-save-all');
  if (saveAllBtn) {
    saveAllBtn.onclick = async () => {
      await saveAdminData();
    };
  }
}

function showToast(message, type = 'info') {
  let toast = document.getElementById('admin-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'admin-toast';
    toast.className = 'fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 transition-all duration-300';
    document.body.appendChild(toast);
  }

  if (type === 'success') {
    toast.className = 'fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 bg-emerald-600 text-white border border-emerald-500';
    toast.innerHTML = `✓ ${message}`;
  } else if (type === 'error') {
    toast.className = 'fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 bg-rose-600 text-white border border-rose-500';
    toast.innerHTML = `✕ ${message}`;
  } else {
    toast.className = 'fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 bg-slate-800 text-slate-200 border border-slate-700';
    toast.innerHTML = `ℹ ${message}`;
  }

  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 4000);
}

// Reusable styling class for inputs
const style = document.createElement('style');
style.innerHTML = `
  .admin-input {
    width: 100%;
    padding: 0.65rem 0.9rem;
    border-radius: 0.75rem;
    background-color: rgba(15, 23, 42, 0.85);
    border: 1px solid rgba(51, 65, 85, 0.8);
    color: #ffffff;
    font-size: 0.825rem;
    transition: all 0.2s ease;
  }
  .admin-input:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
  }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', initAdmin);
