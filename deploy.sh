#!/bin/bash

# Quick Deploy Script for GitHub Pages
# This script helps you deploy the YouTube Error 153 Debug Tool to GitHub Pages

set -e

echo "🚀 YouTube Error 153 Debug Tool - Deployment Script"
echo "=================================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
    git branch -M main
fi

# Check if remote exists
if ! git remote | grep -q origin; then
    echo ""
    echo "❓ Enter your GitHub repository URL:"
    echo "   Example: https://github.com/username/test-youtube-iframe.git"
    read -p "Repository URL: " REPO_URL
    
    git remote add origin "$REPO_URL"
    echo "✅ Remote added: $REPO_URL"
fi

echo ""
echo "📝 Staging files..."
git add .

echo ""
read -p "📋 Enter commit message (default: 'Deploy YouTube Error 153 Debug Tool'): " COMMIT_MSG
COMMIT_MSG=${COMMIT_MSG:-"Deploy YouTube Error 153 Debug Tool"}

echo ""
echo "💾 Committing changes..."
git commit -m "$COMMIT_MSG" || echo "⚠️  No changes to commit"

echo ""
echo "⬆️  Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📌 Next steps:"
echo "1. Go to your GitHub repository"
echo "2. Click Settings → Pages"
echo "3. Under 'Source', select 'GitHub Actions'"
echo "4. Wait 2-3 minutes for deployment"
echo ""
echo "🌐 Your sites will be available at:"
echo "   HTML Version: https://YOUR_USERNAME.github.io/test-youtube-iframe/"
echo "   React Version: https://YOUR_USERNAME.github.io/test-youtube-iframe/react/"
echo ""
echo "🎉 Done!"
