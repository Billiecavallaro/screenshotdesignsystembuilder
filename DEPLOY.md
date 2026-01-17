# Deployment Guide

## Quick Setup with Script

Run the automated setup script:

```bash
./setup-github.sh
```

The script will:
1. Check if git is initialized
2. Ask for your GitHub username and repository name
3. Create the remote connection
4. Push your code to GitHub
5. Provide instructions for GitHub Pages

## Manual Setup

### 1. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `design-system-builder` (or your preferred name)
3. Make it **Public** (or Private if you prefer)
4. **DO NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

### 2. Connect and Push

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/design-system-builder.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **Deploy from a branch**
4. Select **main** branch
5. Select **/ (root)** folder
6. Click **Save**

Your site will be live at:
`https://YOUR_USERNAME.github.io/design-system-builder/`

**Note:** It may take a few minutes for GitHub Pages to deploy.

## Alternative Deployment Options

### Netlify

1. Go to https://app.netlify.com
2. Drag and drop your project folder, or
3. Connect your GitHub repository
4. Netlify will auto-detect and deploy

### Vercel

1. Go to https://vercel.com
2. Import your GitHub repository
3. Vercel will auto-detect and deploy

### GitHub Pages (Alternative Method)

If you want to use a `docs` folder:

1. Create a `docs` folder
2. Copy `index.html` to `docs/index.html`
3. Commit and push
4. In GitHub Settings → Pages, select `/docs` folder

## Troubleshooting

### Authentication Issues

If you get authentication errors:

1. **Use Personal Access Token:**
   - Go to GitHub Settings → Developer settings → Personal access tokens
   - Generate a new token with `repo` permissions
   - Use the token as your password when pushing

2. **Use SSH instead:**
   ```bash
   git remote set-url origin git@github.com:USERNAME/REPO.git
   ```

### GitHub Pages Not Working

- Make sure the repository is public (or you have GitHub Pro)
- Check that `index.html` is in the root directory
- Wait a few minutes for GitHub to build the site
- Check the Actions tab for any build errors

