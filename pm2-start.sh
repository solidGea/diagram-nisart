#!/bin/bash
# PM2 Start Script for Diagram NisArt
# This script loads nvm and starts the Vite preview server

# Load nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Use Node 20
nvm use 20

# Navigate to project root
cd /home/www/diagram.nisart.my.id

# Start PM2 ecosystem
pm2 start ecosystem.config.cjs

# Save PM2 configuration
pm2 save

echo ""
echo "✅ Diagram NisArt service started!"
echo ""
echo "📊 View status:"
echo "   pm2 status"
echo ""
echo "📝 View logs:"
echo "   pm2 logs diagram-nisart"
echo ""
echo "🔄 Restart service:"
echo "   pm2 restart diagram-nisart"
echo ""
echo "🛑 Stop service:"
echo "   pm2 stop diagram-nisart"
echo ""
echo "🌐 Service running on: http://localhost:3027"
echo ""
