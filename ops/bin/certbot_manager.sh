#!/bin/bash
set -e

# Certbot Manager for NexusCMS
# Automates SSL issuance and renewal

DOMAIN=${1}
EMAIL=${2}

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo "Usage: ./certbot_manager.sh <domain> <email>"
    exit 1
fi

echo ">> Requesting SSL Certificate for $DOMAIN..."

# Check if certbot is installed
if ! command -v certbot &> /dev/null; then
    echo "!! Certbot not found. Please install certbot."
    exit 1
fi

# Run Certbot (Standalone mode or Webroot depending on Nginx status)
# Using --nginx plugin is safest if Nginx is already running
certbot --nginx -d "$DOMAIN" -m "$EMAIL" --agree-tos --non-interactive --redirect

echo ">> SSL Certificate setup complete for $DOMAIN"

# Setup Auto-Renewal Cron if not exists
CRON_JOB="0 3 * * * certbot renew --quiet"
(crontab -l 2>/dev/null | grep -F "$CRON_JOB") || (crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -

echo ">> Auto-renewal scheduled."
