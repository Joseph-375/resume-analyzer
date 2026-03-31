#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "╔════════════════════════════════════════╗"
echo "║   AI Resume Analyzer - Quick Setup      ║"
echo "╚════════════════════════════════════════╝"
echo -e "${NC}"

# Check if Node.js is installed
echo -e "${YELLOW}Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js is not installed${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js found: $(node -v)${NC}"

if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm found: $(npm -v)${NC}"

# Create server directory if it doesn't exist
if [ ! -d "server" ]; then
    echo -e "${YELLOW}Creating server directory...${NC}"
    mkdir -p server/models server/controllers server/routes server/utils
fi

# Create client directory if it doesn't exist
if [ ! -d "client" ]; then
    echo -e "${YELLOW}Creating client directory...${NC}"
    mkdir -p client/src/{components,pages,services}
fi

echo ""

# Setup Backend
echo -e "${BLUE}Setting up Backend...${NC}"
cd server

# Copy .env.example if .env doesn't exist
if [ ! -f ".env" ]; then
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo -e "${GREEN}✓ Created .env file${NC}"
    fi
fi

# Install backend dependencies
echo -e "${YELLOW}Installing backend dependencies...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
else
    echo -e "${RED}✗ Failed to install backend dependencies${NC}"
    exit 1
fi

cd ..

echo ""

# Setup Frontend
echo -e "${BLUE}Setting up Frontend...${NC}"
cd client

# Copy .env.example if .env doesn't exist
if [ ! -f ".env.example" ]; then
    echo "VITE_API_URL=http://localhost:5000/api" > .env.example
fi

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo -e "${GREEN}✓ Created .env file${NC}"
fi

# Install frontend dependencies
echo -e "${YELLOW}Installing frontend dependencies...${NC}"
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
else
    echo -e "${RED}✗ Failed to install frontend dependencies${NC}"
    exit 1
fi

cd ..

echo ""
echo -e "${GREEN}╔════════════════════════════════════════╗"
echo "║   Setup Complete! 🎉                   ║"
echo "╚════════════════════════════════════════╝${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo ""
echo "1. ${BLUE}Start MongoDB${NC} (if using local MongoDB):"
echo "   ${GREEN}brew services start mongodb-community${NC}"
echo ""
echo "2. ${BLUE}Start Backend Server${NC} (in one terminal):"
echo "   ${GREEN}cd server && npm run dev${NC}"
echo ""
echo "3. ${BLUE}Start Frontend${NC} (in another terminal):"
echo "   ${GREEN}cd client && npm run dev${NC}"
echo ""
echo "4. ${BLUE}Open your browser${NC} to:"
echo "   ${GREEN}http://localhost:5173${NC}"
echo ""
echo -e "${YELLOW}For more information, see README.md${NC}"
