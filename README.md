# Modern AI & Full-Stack Portfolio with Dynamic Admin Panel

Portfolio web moderne inspiré de l'architecture d'ingénierie en Intelligence Artificielle et Vision par Ordinateur, équipé d'un **panneau d'administration intégré** pour gérer dynamiquement vos **certificats**, **projets**, **compétences** et **informations de profil**.

---

## 🚀 Démarrage Rapide

Pour lancer le portfolio en local :

```bash
node server.js
```

Ou via npm :

```bash
npm start
```

Puis ouvrez votre navigateur :
- **Portfolio Public** : [http://localhost:3000/](http://localhost:3000/)
- **Panneau Admin** : [http://localhost:3000/admin](http://localhost:3000/admin)

---

## 🌟 Fonctionnalités Principales

### 1. Design & Expérience Utilisateur
- **Thème Sombre & Lumineux** : Switch instantané entre Dark Mode et Light Mode.
- **Bilingue (FR / EN)** : Prise en charge intégrée du Français et de l'Anglais.
- **Section Hero Haute Définition** : Conforme au screenshot de référence avec badge de disponibilité animé, typographie percutante, tags technologiques et carte de profil soignée.
- **Assistant Virtuel Interactif ("Chat with my assistant")** : Widget de discussion interactif en bas à droite capable de répondre aux recruteurs et visiteurs au sujet de vos compétences, projets et certifications.

### 2. Gestion des Certificats (Espace Admin)
- Ajoutez de nouveaux certificats avec :
  - Titre du certificat (ex: *Deep Learning Specialization*, *AWS Machine Learning*, etc.)
  - Organisme émetteur (Coursera, DeepLearning.AI, Stanford, OpenCV...)
  - Date d'obtention et Identifiant unique (Credential ID)
  - Lien direct de vérification en ligne
  - Compétences associées (tags)
- Modification et suppression en un clic.
- Mise à jour en temps réel sur la page d'accueil.

### 3. Gestion des Projets & Profil
- Ajout et modification de projets (Titre, Catégorie, Description, Tags, Liens démo & GitHub).
- Personnalisation du profil (Nom, Titre, Bio, Liens LinkedIn, GitHub, Email, CV).
- Sauvegarde automatique sur le serveur (`data.json`) et synchronisation avec le navigateur (`localStorage`).
- Exportation et Importation de sauvegarde JSON en un clic.

---

## 📁 Structure du Projet

```
modern-portfolio-website/
├── data.json              # Base de données locale JSON persistante
├── package.json           # Configuration et scripts Node.js
├── server.js              # Serveur HTTP ultra-rapide sans dépendances lourdes
├── README.md              # Documentation du projet
└── public/
    ├── index.html         # Page principale du Portfolio
    ├── admin.html         # Panneau d'administration complet
    ├── css/
    │   └── styles.css     # Styles personnalisés, animations et glassmorphism
    ├── js/
    │   ├── default-data.js # Données initiales par défaut
    │   ├── app.js         # Moteur de rendu du Portfolio public & Chatbot
    │   └── admin.js       # Moteur CRUD du panneau d'administration
    └── images/
        ├── avatar.jpg     # Photo de profil extraite
        └── reference-screenshot.jpg
```
