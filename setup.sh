#!/bin/bash

echo "🚀 Setting up Fold QA Takehome Challenge"
echo "========================================"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create development build
echo "🔨 Creating development build..."
echo "   This will generate the ios/ folder with native iOS files"
npx expo run:ios

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start the development server: npx expo start --dev-client"
echo "2. Run the example test: maestro test maestro/flows/example_test.yaml"
echo ""
echo "Note: The ios/ folder is generated automatically and can be ignored"
echo "Good luck! 🎉"
