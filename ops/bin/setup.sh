#!/bin/bash
set -e

# Ops Setup Script for NexusCMS
# Idempotent: Can be run multiple times safely

echo ">> Starting NexusCMS Environment Setup..."

# 1. Create Environment File
if [ ! -f .env ]; then
    echo ">> Creating .env from template..."
    if [ -f .env.example ]; then
        cp .env.example .env
    else
        echo "DB_HOST=localhost
DB_USER=root
DB_PASS=password
DB_NAME=nexuscms
PORT=3000
NODE_ENV=development" > .env
    fi
else
    echo ">> .env already exists. Skipping."
fi

# 2. Ensure Directory Permissions (Mocking standard webroot perms)
echo ">> Ensuring content directory permissions..."
chmod -R 755 content/
chmod -R 777 content/uploads

# 3. Check for dependencies (Mock check)
if command -v npm &> /dev/null; then
    echo ">> NPM found. Installing dependencies..."
    npm install --silent
else
    echo "!! NPM not found. Please install Node.js."
    exit 1
fi

echo ">> Setup Complete. Ready to start."
