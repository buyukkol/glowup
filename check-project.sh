#!/bin/bash

echo "==================================="
echo "Community Forum MVP - Health Check"
echo "==================================="
echo ""

# Check Node.js
echo "✓ Node.js version:"
node --version
echo ""

# Check npm
echo "✓ npm version:"
npm --version
echo ""

# Check if node_modules exists
if [ -d "node_modules" ]; then
    echo "✓ Dependencies installed"
else
    echo "✗ Dependencies not installed. Run: npm install"
    exit 1
fi
echo ""

# Check if .env exists
if [ -f ".env" ]; then
    echo "✓ Environment file exists"
else
    echo "⚠ Environment file missing. Copy .env.example to .env"
fi
echo ""

# Count files
echo "Project Statistics:"
echo "  - TypeScript files: $(find src -name '*.ts*' | wc -l)"
echo "  - Test files: $(find src -name '*.test.ts*' | wc -l)"
echo "  - CSS files: $(find src -name '*.css' | wc -l)"
echo ""

# Check key directories
echo "Directory Structure:"
for dir in src/api src/components src/pages src/hooks src/types src/utils src/styles; do
    if [ -d "$dir" ]; then
        echo "  ✓ $dir"
    else
        echo "  ✗ $dir missing"
    fi
done
echo ""

# Check key files
echo "Configuration Files:"
for file in package.json tsconfig.json vite.config.ts eslint.config.js .gitignore; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ✗ $file missing"
    fi
done
echo ""

# Check documentation
echo "Documentation Files:"
for file in README.md API.md SCREENSHOTS.md CONTRIBUTING.md QUICKSTART.md CHANGELOG.md LICENSE; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ✗ $file missing"
    fi
done
echo ""

echo "==================================="
echo "Health check complete!"
echo "==================================="
echo ""
echo "Next steps:"
echo "  1. Run 'npm run dev' to start development server"
echo "  2. Run 'npm test' to run tests"
echo "  3. Run 'npm run build' to build for production"
echo ""
