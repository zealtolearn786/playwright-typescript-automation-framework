# Quick Start Guide

Get the Playwright TypeScript Framework up and running in 5 minutes!

## 🚀 Option 1: Automated Setup (Recommended)

### For Linux/Mac:

```bash
# Download and run setup script
chmod +x complete-setup.sh
./complete-setup.sh
```

### For Windows (PowerShell):

```powershell
# Run setup using npm directly
npm install
npx playwright install
cp .env.example .env
```

## 🚀 Option 2: Manual Setup

### 1. Install Dependencies

```bash
npm install
npx playwright install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Run Your First Test

```bash
npm test
```

### 4. View Results

```bash
npm run report
```

## 📤 Push to GitHub

### 1. Create GitHub Repository

- Go to https://github.com/new
- Name: `playwright-typescript-framework`
- Click **Create repository**

### 2. Push Your Code

```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/playwright-typescript-framework.git
git branch -M main
git push -u origin main
```

### 3. Done! 🎉

Your repository is now on GitHub with automated CI/CD!

## 📝 Quick Command Reference

```bash
npm test                 # Run tests
npm run test:ui          # Interactive UI
npm run test:debug       # Debug mode
npm run test:headed      # Show browser
npm run report           # View report
npm run lint             # Check code
npm run format           # Format code
```

## ✅ Verify Everything Works

```bash
# 1. Check Node.js
node --version           # Should be 18+

# 2. Check npm
npm --version            # Should be 8+

# 3. Run tests
npm test

# 4. View report
npm run report
```

## 🎯 Your First Test

Edit `tests/ui/auth.spec.ts` and update:
- `BASE_URL` - Your application URL
- Test credentials - Update in `.env`

Then run:
```bash
npm test
```

## 📚 Learn More

- See **README.md** for complete documentation
- See **SETUP_GUIDE.md** for detailed setup
- Visit https://playwright.dev for Playwright docs

---

**That's it! You're ready to start automating tests! 🚀**