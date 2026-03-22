# Complete Setup Guide - Playwright TypeScript Framework

This guide will help you set up the framework locally and push it to GitHub.

## 🚀 Prerequisites

- **Node.js**: 18.0.0 or higher
- **npm**: 8.0.0 or higher
- **Git**: Latest version
- **GitHub Account**: For repository hosting

### Check Prerequisites

```bash
node --version    # Should be v18+ 
npm --version     # Should be 8+
git --version     # Should be latest
```

---

## 📁 Part 1: Local Setup

### Step 1: Create Project Directory

```bash
# Create and navigate to project folder
mkdir playwright-typescript-framework
cd playwright-typescript-framework
```

### Step 2: Initialize Git Repository

```bash
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### Step 3: Create Project Structure

```bash
# Create all necessary directories
mkdir -p tests/ui
mkdir -p tests/api
mkdir -p pages
mkdir -p fixtures
mkdir -p utils
mkdir -p test-data
mkdir -p screenshots
mkdir -p videos
mkdir -p test-results
mkdir -p .github/workflows
```

### Step 4: Copy All Files

Create the following files in your project:

1. **package.json** - Dependencies and scripts
2. **tsconfig.json** - TypeScript configuration
3. **playwright.config.ts** - Playwright configuration
4. **.env.example** - Environment template
5. **.env** - Local environment variables
6. **.gitignore** - Git ignore rules
7. **.eslintrc.json** - Linting rules
8. **.prettierrc.json** - Code formatting
9. All files from `pages/`, `fixtures/`, `utils/`, `tests/`, `test-data/`
10. **README.md** - Project documentation
11. **.github/workflows/tests.yml** - CI/CD pipeline

### Step 5: Install Dependencies

```bash
# Install all npm packages
npm install

# Install Playwright browsers
npx playwright install

# Verify installation
npx playwright --version
```

### Step 6: Setup Environment Variables

```bash
# Copy example file
cp .env.example .env

# Edit .env with your credentials
# nano .env   (Linux/Mac)
# or
# notepad .env (Windows)
```

Update `.env` with:
```env
BASE_URL=https://your-app.com
API_BASE_URL=https://api.your-app.com
TEST_USER_EMAIL=your-test-user@example.com
TEST_USER_PASSWORD=your-password
```

### Step 7: Run Initial Tests

```bash
# Run tests to verify setup
npm test

# View results
npm run report
```

---

## 🔧 Part 2: Push to GitHub

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Enter Repository name: `playwright-typescript-framework`
3. Add Description: `Full-fledge Playwright automation framework with TypeScript`
4. Choose **Public** or **Private**
5. Do NOT select:
   - Add README
   - Add .gitignore
   - Add License
6. Click **Create repository**

### Step 2: Add Remote and Push

```bash
# Add GitHub as remote repository
# Replace GITHUB_USERNAME and GITHUB_TOKEN with your credentials
git remote add origin https://github.com/YOUR_USERNAME/playwright-typescript-framework.git

# Verify remote is added
git remote -v

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Complete Playwright TypeScript Framework"

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Authenticate with GitHub

If you haven't authenticated with GitHub yet:

#### Option A: Using GitHub CLI (Recommended)

```bash
# Install GitHub CLI from https://cli.github.com/

# Authenticate
gh auth login

# Follow prompts (select HTTPS, authorize browser)
```

#### Option B: Using Personal Access Token

```bash
# Create token at https://github.com/settings/tokens
# Scopes needed: repo, workflow

# When prompted for password during git push, use the token
git push -u origin main
# Username: YOUR_USERNAME
# Password: YOUR_GITHUB_TOKEN
```

#### Option C: Using SSH

```bash
# Generate SSH key (if not exists)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add key to ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Add public key to GitHub
# https://github.com/settings/keys

# Change remote URL to SSH
git remote set-url origin git@github.com:YOUR_USERNAME/playwright-typescript-framework.git

# Push to GitHub
git push -u origin main
```

### Step 4: Verify Upload

```bash
# Verify all files are pushed
git log --oneline

# Check remote
git remote -v
```

---

## 📦 Using with GitHub Actions

GitHub Actions will automatically run tests when you push or create PRs.

### Configure Secrets for CI/CD

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret** and add:

```
BASE_URL = https://staging.example.com
API_BASE_URL = https://api.staging.example.com
TEST_USER_EMAIL = test@example.com
TEST_USER_PASSWORD = your-password
```

### Monitor Test Runs

1. Go to **Actions** tab in your repository
2. Click on workflow runs
3. View test results and artifacts

---

## 🔄 Updating & Syncing Repository

### Pull Latest Changes

```bash
# Fetch latest changes from remote
git fetch origin

# Pull and merge changes
git pull origin main
```

### Push Your Changes

```bash
# Stage changes
git add .

# Create commit
git commit -m "Descriptive commit message"

# Push to GitHub
git push origin main
```

### Create Feature Branches

```bash
# Create new branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "Add my feature"

# Push branch to GitHub
git push -u origin feature/my-feature

# Create Pull Request on GitHub
# Then merge after review
```

---

## 🎯 Quick Command Reference

### Local Development

```bash
npm test              # Run all tests
npm run test:ui       # Interactive mode
npm run test:debug    # Debug mode
npm run test:headed   # Show browser
npm run report        # View HTML report
npm run lint          # Check code quality
npm run format        # Auto-format code
```

### Git Commands

```bash
git status            # Check status
git add .             # Stage all changes
git commit -m "msg"   # Create commit
git push              # Push to GitHub
git pull              # Pull from GitHub
git log               # View commit history
git branch            # List branches
git checkout -b name  # Create new branch
```

---

## ✅ Verification Checklist

- [ ] Node.js 18+ installed
- [ ] All project files created
- [ ] npm dependencies installed
- [ ] Playwright browsers installed
- [ ] .env file configured with credentials
- [ ] Tests run successfully locally
- [ ] GitHub repository created
- [ ] All files committed and pushed
- [ ] GitHub Actions secrets configured
- [ ] CI/CD workflow running

---

## 🆘 Troubleshooting

### Issue: "Playwright browsers not found"
```bash
npx playwright install
```

### Issue: "Cannot find module"
```bash
npm install
npm run build
```

### Issue: "Git push fails"
```bash
# Verify remote
git remote -v

# Re-authenticate
gh auth logout
gh auth login
```

### Issue: "Tests fail locally"
1. Check .env file is properly configured
2. Verify BASE_URL is accessible
3. Check test credentials are valid
4. Review test logs in console

---

## 📚 Next Steps

1. **Add more test cases** for your application
2. **Create page objects** for each page
3. **Configure CI/CD** with GitHub Actions
4. **Set up branch protection** rules
5. **Add test data** in test-data/ directory
6. **Document** your test scenarios
7. **Integrate** with your development workflow

---

## 📞 Support

For issues:
1. Check README.md for documentation
2. Review Playwright docs: https://playwright.dev
3. Check GitHub issues: https://github.com/microsoft/playwright/issues
4. Create an issue in your repository

---

**Happy Testing! 🚀**