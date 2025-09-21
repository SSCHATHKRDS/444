#!/bin/bash
set -e

COMMIT_MSG=${1:-"versión inicial"}

echo "📦 Agregando cambios..."
git add .
git commit -m "$COMMIT_MSG" || echo "⚠️ Sin cambios que commitear"

echo "🔼 Push a GitHub..."
git push origin main

echo "🚀 Deploy a Firebase..."
firebase deploy

echo "✅ Deploy completo"
