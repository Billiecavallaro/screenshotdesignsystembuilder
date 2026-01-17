#!/bin/bash

# Design System Builder - GitHub Setup Script
# This script helps you push your project to GitHub and set it up for deployment

set -e

echo "🚀 Design System Builder - GitHub Setup"
echo "========================================"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git repository not initialized. Initializing now..."
    git init
    git add .
    git commit -m "Initial commit: Design System Builder MVP"
    echo "✅ Git repository initialized"
    echo ""
fi

# Check if remote already exists
if git remote get-url origin &>/dev/null; then
    echo "⚠️  Remote 'origin' already exists:"
    git remote get-url origin
    read -p "Do you want to update it? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote remove origin
    else
        echo "Keeping existing remote. Exiting."
        exit 0
    fi
fi

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME
if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ GitHub username is required. Exiting."
    exit 1
fi

# Get repository name
read -p "Enter repository name (default: design-system-builder): " REPO_NAME
REPO_NAME=${REPO_NAME:-design-system-builder}

echo ""
echo "📋 Summary:"
echo "   Username: $GITHUB_USERNAME"
echo "   Repository: $REPO_NAME"
echo "   URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""

read -p "Continue? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Cancelled."
    exit 0
fi

# Check if repository exists on GitHub
echo ""
echo "🔍 Checking if repository exists on GitHub..."
if curl -s -o /dev/null -w "%{http_code}" "https://github.com/$GITHUB_USERNAME/$REPO_NAME" | grep -q "200"; then
    echo "✅ Repository already exists on GitHub"
else
    echo "⚠️  Repository doesn't exist yet. Please create it first:"
    echo ""
    echo "   1. Go to: https://github.com/new"
    echo "   2. Repository name: $REPO_NAME"
    echo "   3. Make it Public (or Private if you prefer)"
    echo "   4. DO NOT initialize with README, .gitignore, or license"
    echo "   5. Click 'Create repository'"
    echo ""
    read -p "Press Enter after you've created the repository..."
fi

# Add remote
echo ""
echo "🔗 Adding remote repository..."
git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git" || {
    echo "❌ Failed to add remote. It may already exist."
    exit 1
}
echo "✅ Remote added"

# Set branch to main
echo ""
echo "🌿 Setting branch to 'main'..."
git branch -M main 2>/dev/null || echo "Already on main branch"
echo "✅ Branch set to main"

# Push to GitHub
echo ""
echo "📤 Pushing to GitHub..."
echo "   (You may be prompted for your GitHub credentials)"
echo ""

if git push -u origin main; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🎉 Your repository is now live at:"
    echo "   https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo ""
    echo "📄 Next steps for GitHub Pages deployment:"
    echo ""
    echo "   1. Go to: https://github.com/$GITHUB_USERNAME/$REPO_NAME/settings/pages"
    echo "   2. Under 'Source', select 'Deploy from a branch'"
    echo "   3. Select 'main' branch"
    echo "   4. Select '/ (root)' folder"
    echo "   5. Click 'Save'"
    echo ""
    echo "   Your site will be live at:"
    echo "   https://$GITHUB_USERNAME.github.io/$REPO_NAME/"
    echo ""
    echo "   Note: It may take a few minutes for GitHub Pages to deploy."
    echo ""
else
    echo ""
    echo "❌ Failed to push. Common issues:"
    echo "   - Repository doesn't exist on GitHub (create it first)"
    echo "   - Authentication failed (check your GitHub credentials)"
    echo "   - Network issues"
    echo ""
    echo "You can try manually:"
    echo "   git push -u origin main"
    exit 1
fi

