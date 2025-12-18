#!/bin/bash
# Deployment script for the Physical AI & Humanoid Robotics Book

# This script builds the Docusaurus site and prepares it for deployment

set -e  # Exit immediately if a command exits with a non-zero status

echo "Starting deployment process for Physical AI & Humanoid Robotics Book..."

# Ensure we're in the correct directory
cd "$(dirname "$0")"

# Install dependencies
echo "Installing dependencies..."
npm install

# Clean previous build
echo "Cleaning previous build..."
rm -rf build/

# Build the site
echo "Building the Docusaurus site..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "Build successful!"
    echo "The site has been built in the 'build' directory"
    echo "You can now deploy the contents of the 'build' directory to your web server"
else
    echo "Build failed!"
    exit 1
fi

# Optional: Deploy to GitHub Pages (uncomment to use)
# echo "Deploying to GitHub Pages..."
# git add .
# git commit -m "Deploy site: $(date)" || exit 0
# git subtree push --prefix build origin gh-pages

echo "Deployment preparation complete!"