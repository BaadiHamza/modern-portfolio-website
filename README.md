# 🚀 Portfolio Ingénieur IA avec Espace Administrateur

Portfolio moderne et élégant d'**Ingénieur en Intelligence Artificielle & Data Science** avec **Back-Office d'Administration sécurisé** permettant la gestion dynamique des documents (CV en PDF, attestations, rapports de projets), des réalisations et du profil.

---

## ✨ Fonctionnalités Clés

### 🌐 1. Portfolio Public (Inspiré du design moderne dark mode)
- **Hero Section Impactante** :
  - Badge animé *ARTIFICIAL INTELLIGENCE ENGINEER • MOROCCO*
  - Titre : *"I build intelligent systems that serve the real world."*
  - Boutons d'action : **Explore projects** et **Download my CV** (relié au fichier CV actif sur le serveur)
  - Badges de tags de compétences (Python, IA, ML & DL, Computer Vision, LLM & RAG, NLP...)
  - Liens sociaux (LinkedIn, GitHub, Email)
  - Carte photo moderne avec statut "Available"
- **Assistant Virtuel Interactif ("Chat with my assistant")** :
  - Mini-chatbot IA intégré en bas à droite pour répondre aux questions des recruteurs (CV, projets, compétences, contact).
- **Espace Téléchargement Documents & CV** :
  - Liste de tous les documents officiels disponibles (CV principal, Rapports de projets, Certificats).
  - Prévisualisation PDF intégrée dans une modale ou téléchargement direct en un clic.
- **Sections Complètes** :
  - **À propos** avec statistiques clés (Expérience, Projets, Certificats, F1 Score).
  - **Compétences** catégorisées (Machine Learning, NLP/LLM, Full-Stack/MLOps).
  - **Projets** avec filtres par catégorie, liens GitHub, démos et rapports joints.
  - **Certifications** professionnelles.
  - **Parcours** : Expérience professionnelle & Formation académique.
  - **Formulaire de Contact** interactif connecté au back-office.
- **Fonctions d'Ergonomie** :
  - Sélecteur de langue **FR / EN**.
  - Toggle **Mode Sombre / Mode Clair**.

---

### 🔒 2. Espace Administrateur Sécurisé (`/admin`)
- **Authentification Sécurisée** :
  - Page de connexion `/admin/login.html` avec session HTTP sécurisée et mot de passe hashé (`bcryptjs`).
  - En production, l’identifiant et le mot de passe sont définis avec des variables d’environnement ; le mot de passe par défaut n’est réservé qu’au développement local.
- **Gestionnaire de Documents & CV** :
  - Upload facile avec **Glisser-Déposer (Drag & Drop)** de fichiers (PDF, DOCX, images).
  - Choix de la catégorie : *CV*, *Certificat*, *Rapport*, *Attestation*.
  - **Définition du CV Principal** : Possibilité de désigner en un clic n'importe quel document comme étant le CV officiel téléchargeable par les visiteurs.
  - Suppression et téléchargement direct.
- **Gestion des Projets** :
  - Ajout de projets avec image d'illustration, description, tags, liens et liaison avec un document/rapport PDF.
- **Gestion des Certifications & Parcours** :
  - Ajout de certificats avec justificatifs PDF, gestion des expériences et diplômes.
- **Boîte de Réception** :
  - Consultation des messages envoyés par les visiteurs via le formulaire de contact public.

---

## 🛠️ Stack Technique
- **Backend** : Node.js, Express.js
- **Sécurité** : Express-Session, Bcryptjs
- **Gestion Fichiers / Uploads** : Multer (PDF, DOCX, Images, ZIP)
- **Persistance** : JSON Data Store atomique
- **Frontend** : HTML5, Tailwind CSS, FontAwesome 6, Vanilla JavaScript (zéro dépendance lourde)

---

## 🚀 Démarrage Rapide

### 1. Installation des dépendances
```bash
npm install
```

### 2. Lancement du serveur
```bash
npm start
```
Ou avec rechargement automatique en développement :
```bash
npm run dev
```

### 3. Accès dans le navigateur
- **Portfolio Public** : [http://localhost:3000](http://localhost:3000)
- **Espace Administrateur** : [http://localhost:3000/admin/login.html](http://localhost:3000/admin/login.html)
  - En local uniquement : identifiant `admin`, mot de passe `admin123`.
  - En production, définissez un identifiant et un mot de passe forts dans les variables d’environnement.

---

## 🌍 Déploiement gratuit sur Oracle Cloud Always Free

L'application utilise Express et conserve ses données sur disque. Une VM Oracle Always Free permet de conserver cette architecture et les fichiers gérés depuis l'admin. Sélectionnez uniquement une forme affichée **Always Free-eligible** et créez-la dans la région principale de votre compte. La capacité peut varier selon la région.

Sur la VM, configurez Node.js, puis installez le projet et ses dépendances avec `npm ci`. Lancez l'application avec `npm start` sous un gestionnaire de service (par exemple `systemd`) afin qu'elle redémarre après un reboot. Le port HTTP est lu depuis `PORT`.

Configurez ces variables dans un fichier d'environnement non public :

```text
NODE_ENV=production
PORT=3000
PORTFOLIO_DATA_DIR=/var/lib/portfolio-ai-admin
SESSION_SECRET=<secret aléatoire long>
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<mot de passe fort unique>
```

Le répertoire de données doit être persistant et accessible en écriture par l'utilisateur du service. Lors de sa première initialisation, l'application copie les données publiques du portfolio depuis `data/seed.json` et `seed-uploads/`. Les messages privés ne sont pas inclus dans ces données de départ. Configurez un pare-feu et un reverse proxy HTTPS avant de rendre le site public.

Ne versionnez jamais `data/database.json`, les fichiers du répertoire live `uploads/`, ni les secrets. Oracle demande une vérification de compte lors de l'inscription ; les ressources Always Free restent gratuites tant que vous ne créez pas de ressources payantes ou ne dépassez pas leurs limites.

### Persistance sur Render

Le service Web gratuit Render ne conserve pas les modifications du système de fichiers après un redémarrage ou un redéploiement. Cette application écrit sa base JSON et les fichiers envoyés par l'admin sur disque ; `PORTFOLIO_DATA_DIR=/tmp/...` ne les rend donc pas persistants.

Pour conserver les ajouts sur Render, passez le service Web à une offre compatible avec les disques persistants, ajoutez un disque monté sur `/var/data`, puis définissez `PORTFOLIO_DATA_DIR=/var/data` dans **Environment**. La base sera enregistrée dans `/var/data/database.json` et les fichiers dans `/var/data/uploads/`. Le service vérifie maintenant au démarrage qu'il n'utilise pas `/tmp` en production.
