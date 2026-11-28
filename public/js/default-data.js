const DEFAULT_PORTFOLIO_DATA = {
  "profile": {
    "name": "Hamza Baadi",
    "roleBadge": "ARTIFICIAL INTELLIGENCE ENGINEER · MOROCCO",
    "headline": "I build intelligent systems that serve the real world.",
    "subheadline": "Hamza Baadi — applied AI, computer vision, and full-stack development.",
    "location": "Morocco",
    "email": "baadi.hamza.dev@gmail.com",
    "linkedin": "https://linkedin.com/in/baadi-hamza",
    "github": "https://github.com/BaadiHamza",
    "cvUrl": "#",
    "avatarUrl": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "heroTags": [
      "Python", "IA", "ML & DL", "Computer Vision", "LLM & RAG", "Full Stack", "Freelance", "CDI", "CDD"
    ],
    "about": {
      "fr": "Ingénieur passionné par l'Intelligence Artificielle et le développement Full-Stack. Je conçois et déploie des modèles de Deep Learning, de vision par ordinateur et des architectures RAG robustes, intégrés dans des applications web et mobiles modernes, performantes et intuitives.",
      "en": "Passionate Artificial Intelligence Engineer and Full-Stack Developer. I design and deploy deep learning models, computer vision pipelines, and production-grade RAG architectures seamlessly integrated into modern, intuitive web and mobile applications."
    },
    "stats": [
      { "label": "Années d'expérience", "value": "3+" },
      { "label": "Projets déployés", "value": "15+" },
      { "label": "Certifications obtenues", "value": "8+" },
      { "label": "Taux de satisfaction", "value": "100%" }
    ]
  },
  "certificates": [
    {
      "id": "cert-1",
      "title": "Deep Learning Specialization",
      "issuer": "DeepLearning.AI & Coursera",
      "issueDate": "Jan 2024",
      "credentialId": "DLS-AI-94821",
      "credentialUrl": "https://coursera.org/verify/specialization/DLS",
      "category": "AI & Deep Learning",
      "image": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
      "skills": ["Neural Networks", "CNN", "RNN", "Transformers", "Hyperparameter Tuning"]
    },
    {
      "id": "cert-2",
      "title": "Computer Vision with Deep Learning & YOLO",
      "issuer": "OpenCV University & PyTorch",
      "issueDate": "Nov 2023",
      "credentialId": "CV-PT-77123",
      "credentialUrl": "https://opencv.org/verify/CV-PT",
      "category": "Computer Vision",
      "image": "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80",
      "skills": ["Object Detection", "Segmentation", "YOLOv8", "OpenCV", "PyTorch"]
    },
    {
      "id": "cert-3",
      "title": "Generative AI with Large Language Models",
      "issuer": "AWS & DeepLearning.AI",
      "issueDate": "Mars 2024",
      "credentialId": "AWS-GENAI-44310",
      "credentialUrl": "https://aws.amazon.com/training",
      "category": "GenAI & LLMs",
      "image": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
      "skills": ["LLMs", "RLHF", "LangChain", "Vector Databases", "RAG Pipelines"]
    },
    {
      "id": "cert-4",
      "title": "Meta Full-Stack Professional Certificate",
      "issuer": "Meta & Coursera",
      "issueDate": "Août 2023",
      "credentialId": "META-FS-28941",
      "credentialUrl": "https://coursera.org/verify/meta-fs",
      "category": "Full Stack Web",
      "image": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
      "skills": ["React.js", "Django", "REST APIs", "PostgreSQL", "CI/CD"]
    }
  ],
  "projects": [
    {
      "id": "proj-1",
      "title": "Smart Parking with Real-Time Computer Vision",
      "category": "AI / Computer Vision",
      "description": "Système intelligent de gestion de stationnement urbain en temps réel basé sur YOLOv8 pour la détection de places disponibles, couplé à une application mobile React Native.",
      "image": "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80",
      "tags": ["Python", "YOLOv8", "FastAPI", "React Native", "OpenCV", "Docker"],
      "demoUrl": "#",
      "githubUrl": "https://github.com/BaadiHamza"
    },
    {
      "id": "proj-2",
      "title": "Autonomous RAG Knowledge Engine",
      "category": "Generative AI",
      "description": "Assistant documentaire d'entreprise basé sur LangChain, Milvus et Llama 3 capable d'indexer des milliers de documents juridiques et techniques avec citations vérifiées.",
      "image": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      "tags": ["LangChain", "Llama 3", "ChromaDB", "FastAPI", "Next.js", "Tailwind"],
      "demoUrl": "#",
      "githubUrl": "https://github.com/BaadiHamza"
    },
    {
      "id": "proj-3",
      "title": "Medical Imaging Diagnostic Assistant",
      "category": "Healthcare & AI",
      "description": "Classification et segmentation des anomalies radiologiques thoraciques par Vision Transformers (ViT) avec explicabilité Grad-CAM pour assister les radiologues.",
      "image": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      "tags": ["PyTorch", "Vision Transformers", "Grad-CAM", "Flask", "React"],
      "demoUrl": "#",
      "githubUrl": "https://github.com/BaadiHamza"
    }
  ],
  "skills": {
    "AI & Data Science": [
      { "name": "Python & C++", "level": 95 },
      { "name": "PyTorch & TensorFlow", "level": 90 },
      { "name": "Computer Vision (YOLO, OpenCV)", "level": 92 },
      { "name": "LLMs, RAG & LangChain", "level": 88 },
      { "name": "Deep Learning & Transformers", "level": 90 }
    ],
    "Full-Stack & Cloud": [
      { "name": "React.js & Next.js", "level": 88 },
      { "name": "Node.js & FastAPI", "level": 90 },
      { "name": "React Native", "level": 82 },
      { "name": "Docker & Kubernetes", "level": 80 },
      { "name": "PostgreSQL & Vector DBs", "level": 85 }
    ]
  },
  "experiences": [
    {
      "period": "2023 - Présent",
      "role": "Ingénieur IA & Développeur Full Stack",
      "company": "Projets Clients & Freelance",
      "location": "Casablanca, Maroc",
      "description": "Conception de solutions d'intelligence artificielle sur mesure, intégration d'APIs prédictives et développement d'applications cloud-native pour des clients internationaux."
    },
    {
      "period": "2022 - 2023",
      "role": "Ingénieur R&D Vision par Ordinateur",
      "company": "Tech Innovation Lab",
      "location": "Maroc",
      "description": "Développement d'algorithmes d'inspection optique automatisée et de suivi d'objets en temps réel sur flux vidéo multi-caméras."
    }
  ],
  "education": [
    {
      "period": "2020 - 2024",
      "degree": "Diplôme d'Ingénieur d'État en Informatique & IA",
      "institution": "École Nationale Supérieure d'Informatique",
      "description": "Spécialisation en Systèmes Intelligents, Vision Artificielle, Machine Learning et Architectures Distribuées."
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DEFAULT_PORTFOLIO_DATA;
}
