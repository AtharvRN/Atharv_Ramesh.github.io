#!/bin/bash

# Simple local server script for the academic website
# This script provides multiple options to serve the website locally

echo "🌐 Academic Website Local Server"
echo "================================"
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "Option 1: Python 3 HTTP Server"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Option 1: Python HTTP Server"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
else
    echo "Python not found. Please install Python or use an alternative method:"
    echo ""
    echo "Alternative methods:"
    echo "1. Use Node.js: npx http-server -p 8000"
    echo "2. Use PHP: php -S localhost:8000"
    echo "3. Open index.html directly in your browser"
    echo "4. Use VS Code Live Server extension"
fi
