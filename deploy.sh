#!/bin/bash

# Dokploy Deployment Script for tdi-vms

echo "Building and preparing tdi-vms application for Dokploy deployment..."

# Build the application
echo "Installing dependencies..."
npm install

echo "Building the application..."
npm run build

echo "Build completed successfully!"

echo "To deploy to Dokploy, ensure your docker-compose.yml and Dockerfile are in place."
echo "Then you can either:"
echo "1. Push to Git and use Dokploy's Git integration"
echo "2. Use Dokploy's manual Docker Compose deployment"
echo ""
echo "The application will be available on port 7000."
