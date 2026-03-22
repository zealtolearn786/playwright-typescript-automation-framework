#!/bin/bash

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  Playwright TypeScript Framework - Complete Setup Script   ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Function to print status
print_status() {
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}▶ $1${NC}"
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

# Check prerequisites
print_status "Checking Prerequisites"

if ! command -v node &> /dev/null; then
    print_error "Node.js not installed"
    exit 1
fi
print_success "Node.js $(node --version) installed"

if ! command -v npm &> /dev/null; then
    print_error "npm not installed"
    exit 1
fi
print_success "npm $(npm --version) installed"

if ! command -v git &> /dev/null; then
    print_error "Git not installed"
    exit 1
fi
print_success "Git $(git --version | awk '{print $3}') installed"

# Create directories
print_status "Creating Project Structure"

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

print_success "Project directories created"

# Initialize git
print_status "Initializing Git Repository"

if [ ! -d .git ]; then
    git init
    print_success "Git repository initialized"
else
    print_success "Git repository already exists"
fi

# Install dependencies
print_status "Installing npm Dependencies"

npm install
if [ $? -eq 0 ]; then
    print_success "npm packages installed"
else
    print_error "Failed to install npm packages"
    exit 1
fi

# Install Playwright
print_status "Installing Playwright Browsers"

npx playwright install
if [ $? -eq 0 ]; then
    print_success "Playwright browsers installed"
else
    print_error "Failed to install Playwright browsers"
    exit 1
fi

# Setup environment
print_status "Configuring Environment Variables"

if [ ! -f .env ]; then
    if [ -f .env.example ]; then
        cp .env.example .env
        print_success ".env file created from template"
    else
        print_error ".env.example not found"
    fi
else
    print_success ".env file already exists"
fi

# Verify TypeScript
print_status "Verifying TypeScript Configuration"

npx tsc --noEmit 2>/dev/null
if [ $? -eq 0 ]; then
    print_success "TypeScript configuration valid"
else
    print_error "TypeScript configuration has issues"
fi

# Git configuration
print_status "Configuring Git"

if [ -z "$(git config user.name)" ]; then
    read -p "Enter your Git name: " git_name
    git config user.name "$git_name"
    print_success "Git user name set: $git_name"
else
    print_success "Git user name already configured"
fi

if [ -z "$(git config user.email)" ]; then
    read -p "Enter your Git email: " git_email
    git config user.email "$git_email"
    print_success "Git user email set: $git_email"
else
    print_success "Git user email already configured"
fi

# Summary
echo ""
echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║                    Setup Complete! ✓                       ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

echo -e "${YELLOW}📋 Next Steps:${NC}"
echo ""
echo -e "  1. ${BLUE}Edit .env file${NC} with your credentials:"
echo -e "     ${GREEN}nano .env${NC} (Linux/Mac) or ${GREEN}notepad .env${NC} (Windows)"
echo ""
echo -e "  2. ${BLUE}Run tests:${NC}"
echo -e "     ${GREEN}npm test${NC}"
echo ""
echo -e "  3. ${BLUE}View HTML report:${NC}"
echo -e "     ${GREEN}npm run report${NC}"
echo ""
echo -e "  4. ${BLUE}Push to GitHub:${NC}"
echo -e "     ${GREEN}git add .${NC}"
echo -e "     ${GREEN}git commit -m \"Initial commit\"${NC}"
echo -e "     ${GREEN}git remote add origin https://github.com/USERNAME/playwright-typescript-framework.git${NC}"
echo -e "     ${GREEN}git branch -M main${NC}"
echo -e "     ${GREEN}git push -u origin main${NC}"
echo ""

echo -e "${YELLOW}📚 Available Commands:${NC}"
echo -e "  ${GREEN}npm test${NC}              Run all tests"
echo -e "  ${GREEN}npm run test:ui${NC}        Interactive mode"
echo -e "  ${GREEN}npm run test:debug${NC}     Debug mode"
echo -e "  ${GREEN}npm run test:headed${NC}    Show browser"
echo -e "  ${GREEN}npm run test:parallel${NC}  Run in parallel"
echo -e "  ${GREEN}npm run report${NC}        View HTML report"
echo -e "  ${GREEN}npm run lint${NC}          Check code quality"
echo -e "  ${GREEN}npm run format${NC}        Format code"
echo ""

echo -e "${BLUE}Documentation:${NC}"
echo -e "  📖 README.md - Project overview"
echo -e "  📖 SETUP_GUIDE.md - Detailed setup guide"
echo ""

echo -e "${GREEN}Happy Testing! 🚀${NC}"
echo ""