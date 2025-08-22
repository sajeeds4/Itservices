#!/bin/bash

echo "🛑 Stopping GMS IT Services & Consultancy Application"
echo "===================================================="

# Stop all containers
docker-compose down

echo "✅ Application stopped successfully!"
echo ""
echo "💡 Tips:"
echo "   To start again: ./start.sh"
echo "   To remove all data: docker-compose down -v"
echo "   To see logs: docker-compose logs"
