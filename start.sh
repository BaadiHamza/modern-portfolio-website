#!/bin/bash
# Script de lancement du Portfolio IA avec Back-office Admin

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "=========================================================="
echo "🚀 Démarrage du Portfolio IA de Hamza Baadi..."
echo "=========================================================="

if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances npm..."
    npm install
fi

echo "🌐 Lancement du serveur sur le port 3000..."
node server.js
