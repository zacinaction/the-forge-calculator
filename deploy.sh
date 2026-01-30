#!/bin/bash

# Deployment script for The Forge Calculator
# This script builds the Next.js static export and prepares it for CyberPanel/OpenLiteSpeed

set -e

echo "🚀 Starting deployment build..."

# Build the Next.js static export
echo "📦 Building Next.js static export..."
npm run build

# Check if build was successful
if [ ! -d "out" ]; then
  echo "❌ Build failed: 'out' directory not found"
  exit 1
fi

# Copy .htaccess to out folder
echo "📋 Copying .htaccess to out folder..."
cp .htaccess out/.htaccess

# Create a zip file for easy upload
echo "📦 Creating deployment archive..."
cd out
zip -r ../forge-calculator-deploy.zip .
cd ..

echo "✅ Deployment package created: forge-calculator-deploy.zip"
echo ""
echo "📝 Next steps:"
echo "1. Upload the contents of the 'out' folder to your CyberPanel document root"
echo "2. Or upload 'forge-calculator-deploy.zip' and extract it on your server"
echo "3. Ensure .htaccess is in your document root"
echo "4. Verify file permissions (644 for files, 755 for directories)"
