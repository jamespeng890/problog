#!/bin/bash
set -e

# Nginx Configuration Generator
# Usage: ./nginx_generator.sh <domain> <port>

DOMAIN=${1:-localhost}
PORT=${2:-3000}
CONFIG_TEMPLATE="ops/config/nginx.conf.hbs"
OUTPUT_DIR="ops/generated_configs"
OUTPUT_FILE="$OUTPUT_DIR/$DOMAIN.conf"

mkdir -p "$OUTPUT_DIR"

if [ ! -f "$CONFIG_TEMPLATE" ]; then
    echo "Error: Template file not found at $CONFIG_TEMPLATE"
    exit 1
fi

echo ">> Generating Nginx config for $DOMAIN on port $PORT..."

# Simple template substitution (sed is sufficient for this bash utility)
# In a real node app, we might use the JS engine, but this is an Ops script.
sed -e "s/{{DOMAIN}}/$DOMAIN/g" \
    -e "s/{{PORT}}/$PORT/g" \
    "$CONFIG_TEMPLATE" > "$OUTPUT_FILE"

echo ">> Config generated at $OUTPUT_FILE"
echo ">> To enable: sudo ln -s $(pwd)/$OUTPUT_FILE /etc/nginx/sites-enabled/$DOMAIN.conf"
