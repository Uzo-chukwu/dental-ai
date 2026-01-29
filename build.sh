#!/bin/bash

echo "🚀 Building OG AI DApp for Production..."

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next out

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the Next.js app
echo "🏗️ Building Next.js application..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📁 Output directory: out/"
    echo ""
    echo "🚢 To deploy:"
    echo "  Vercel: vercel --prod"
    echo "  Netlify: netlify deploy --prod"
    echo "  Manual: Upload the 'out' folder to your hosting provider"
else
    echo "❌ Build failed!"
    exit 1
fi