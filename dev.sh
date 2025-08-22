#!/bin/bash

echo "📋 GMS IT Services & Consultancy - Development Commands"
echo "======================================================"

case "$1" in
    "logs")
        echo "📄 Showing application logs..."
        docker-compose logs -f
        ;;
    "restart")
        echo "🔄 Restarting application..."
        docker-compose restart
        ;;
    "build")
        echo "🏗️  Rebuilding containers..."
        docker-compose up --build -d
        ;;
    "clean")
        echo "🧹 Cleaning up containers and volumes..."
        docker-compose down -v
        docker system prune -f
        ;;
    "status")
        echo "📊 Container status:"
        docker-compose ps
        echo ""
        echo "💾 Volume usage:"
        docker volume ls | grep alpha
        ;;
    "shell-backend")
        echo "🐚 Opening shell in backend container..."
        docker-compose exec strapi bash
        ;;
    "shell-frontend")
        echo "🐚 Opening shell in frontend container..."
        docker-compose exec frontend bash
        ;;
    "db")
        echo "🗄️  Connecting to database..."
        docker-compose exec postgres psql -U strapi -d strapi
        ;;
    *)
        echo "Usage: $0 {logs|restart|build|clean|status|shell-backend|shell-frontend|db}"
        echo ""
        echo "Available commands:"
        echo "  logs           - Show live application logs"
        echo "  restart        - Restart all containers"
        echo "  build          - Rebuild and restart containers"
        echo "  clean          - Remove containers and volumes"
        echo "  status         - Show container and volume status"
        echo "  shell-backend  - Open shell in Strapi container"
        echo "  shell-frontend - Open shell in React container"
        echo "  db             - Connect to PostgreSQL database"
        ;;
esac
