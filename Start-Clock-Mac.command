#!/bin/bash
clear
echo "Starting Analog Desktop Clock..."

# Change to the directory where the script is located
cd "$(dirname "$0")"

# Check if node is installed
if ! command -v node &> /dev/null
then
    echo "NodeJS is not installed! Please install it from https://nodejs.org/"
    read -p "Press enter to exit"
    exit
fi

# Check if node_modules exists, install dependencies if missing
if [ ! -d "node_modules" ]; then
    echo "First time setup: Installing dependencies. This might take a minute..."
    npm install
fi

# Start the dev server and automatically open the default browser
echo "Starting the clock..."
npm run dev -- --open
