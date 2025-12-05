# Push to GitHub Instructions

Your code has been committed locally. Follow these steps to push to GitHub:

## Option 1: Using GitHub CLI (if installed)

1. Create a new repository on GitHub:
```bash
gh repo create portfolio-website --public --source=. --remote=origin --push
```

## Option 2: Manual Steps

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `portfolio-website` (or your preferred name)
   - Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
   - Click "Create repository"

2. **Add the remote and push:**
```bash
# Add your GitHub repository as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Or if using SSH:
# git remote add origin git@github.com:YOUR_USERNAME/portfolio-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Option 3: Quick Push (if you already have a GitHub repo)

If you already created a repository on GitHub, just run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Troubleshooting

If you get authentication errors:
- For HTTPS: You may need to use a Personal Access Token instead of password
- For SSH: Make sure your SSH key is added to GitHub
- Or use GitHub Desktop app for easier authentication

