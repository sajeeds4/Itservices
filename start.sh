#!/bin/bash

echo "🚀 Starting GMS IT Services & Consultancy Application"
echo "====================================================="

# Check if Docker is running
if ! docker info >/dev/null 2>&1; then
    echo "❌ Docker is not running. Starting Docker..."
    sudo systemctl start docker
    sleep 3
fi

# Check if containers are already running
if docker-compose ps | grep -q "Up"; then
    echo "⚠️  Some containers are already running. Stopping them first..."
    docker-compose down
fi

echo "🏗️  Building and starting containers..."
docker-compose up --build -d

echo "⏳ Waiting for services to start..."
sleep 10

# Check if services are running
echo "🔍 Checking service status..."
if docker-compose ps | grep -q "Up"; then
    echo ""
    echo "✅ Application started successfully!"
    echo ""
    echo "🌐 Access your application:"
    echo "   Frontend:     http://localhost:5173"
    echo "   Strapi Admin: http://localhost:1337/admin"
    echo "   Database:     localhost:5432 (user: strapi, db: strapi)"
    echo ""
    echo "📋 First time setup:"
    echo "1. Go to http://localhost:1337/admin"
    echo "2. Create your admin account"
    echo "3. Start adding content!"
    echo ""
    echo "🛑 To stop the application, run: ./stop.sh"
else
    echo "❌ Failed to start some services. Check the logs:"
    docker-compose logs
fi
