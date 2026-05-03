#!/bin/bash
# PM2 Stop Script for Diagram NisArt

# Load nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Use Node 20
nvm use 20

# Stop PM2 process
pm2 stop diagram-nisart

echo ""
echo "🛑 Diagram NisArt service stopped!"
echo ""
echo "To restart: ./pm2-start.sh"
echo "To delete: pm2 delete diagram-nisart"
echo ""
