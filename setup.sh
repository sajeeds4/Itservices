#!/bin/bash

echo "🚀 Setting up GMS IT Services & Consultancy Project"
echo "=================================================="

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check and install Docker
echo "📦 Checking Docker installation..."
if command_exists docker; then
    echo "✅ Docker is already installed"
    docker --version
else
    echo "❌ Docker not found. Installing Docker..."
    
    # Update package list
    sudo apt update
    
    # Install Docker
    sudo apt install -y docker.io
    
    # Start and enable Docker service
    sudo systemctl start docker
    sudo systemctl enable docker
    
    # Add current user to docker group
    sudo usermod -aG docker $USER
    
    echo "✅ Docker installed successfully"
    echo "⚠️  You may need to log out and log back in for Docker permissions to take effect"
fi

# Check Docker Compose
echo "🐳 Checking Docker Compose..."
if command_exists docker-compose; then
    echo "✅ Docker Compose is available"
    docker-compose --version
else
    echo "❌ Docker Compose not found"
    echo "ℹ️  Docker Compose should be included with Docker installation"
fi

# Check if Docker daemon is running
echo "🔍 Checking Docker daemon..."
if docker info >/dev/null 2>&1; then
    echo "✅ Docker daemon is running"
else
    echo "⚠️  Starting Docker daemon..."
    sudo systemctl start docker
fi

echo ""
echo "🎯 Setup complete! Next steps:"
echo "1. Run './start.sh' to start the application"
echo "2. Visit http://localhost:1337/admin to setup Strapi admin"
echo "3. Visit http://localhost:5173 to view the frontend"
echo ""
echo "📝 Note: If you get permission errors with Docker, try:"
echo "   sudo usermod -aG docker $USER"
echo "   Then log out and log back in"
