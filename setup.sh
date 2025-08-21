#!/bin/bash

# CarbonSeal Setup Script
# This script sets up the complete CarbonSeal application

set -e

echo "🌱 CarbonSeal Setup Script"
echo "=========================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    print_success "Docker is installed"
}

# Check if Node.js is installed
check_node() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $(node -v)"
        exit 1
    fi
    print_success "Node.js $(node -v) is installed"
}

# Check if npm is installed
check_npm() {
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    print_success "npm is installed"
}

# Start AvalancheGo
start_avalanche() {
    print_status "Starting AvalancheGo node..."
    
    if docker ps | grep -q carbonseal-avalanche; then
        print_warning "AvalancheGo is already running"
    else
        docker-compose up -d avalanchego
        print_success "AvalancheGo started successfully"
        
        # Wait for AvalancheGo to be ready
        print_status "Waiting for AvalancheGo to be ready..."
        sleep 10
        
        # Check if AvalancheGo is responding
        if curl -s http://localhost:9650/ext/health > /dev/null; then
            print_success "AvalancheGo is ready"
        else
            print_warning "AvalancheGo might still be starting up..."
        fi
    fi
}

# Install backend dependencies
setup_backend() {
    print_status "Setting up backend..."
    
    cd backend
    
    if [ ! -f "package.json" ]; then
        print_error "Backend package.json not found"
        exit 1
    fi
    
    print_status "Installing backend dependencies..."
    npm install
    
    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        print_status "Creating backend .env file..."
        cp env.example .env
        print_warning "Please update backend/.env with your Supabase credentials"
    else
        print_success "Backend .env file already exists"
    fi
    
    cd ..
    print_success "Backend setup completed"
}

# Install frontend dependencies
setup_frontend() {
    print_status "Setting up frontend..."
    
    cd frontend
    
    if [ ! -f "package.json" ]; then
        print_error "Frontend package.json not found"
        exit 1
    fi
    
    print_status "Installing frontend dependencies..."
    npm install
    
    # Create .env.local file if it doesn't exist
    if [ ! -f ".env.local" ]; then
        print_status "Creating frontend .env.local file..."
        cp env.example .env.local
        print_success "Frontend .env.local file created"
    else
        print_success "Frontend .env.local file already exists"
    fi
    
    cd ..
    print_success "Frontend setup completed"
}

# Build frontend
build_frontend() {
    print_status "Building frontend..."
    cd frontend
    npm run build
    cd ..
    print_success "Frontend build completed"
}

# Start development servers
start_dev_servers() {
    print_status "Starting development servers..."
    
    # Start backend in background
    print_status "Starting backend server..."
    cd backend
    npm run dev &
    BACKEND_PID=$!
    cd ..
    
    # Wait a moment for backend to start
    sleep 3
    
    # Start frontend in background
    print_status "Starting frontend server..."
    cd frontend
    npm run dev &
    FRONTEND_PID=$!
    cd ..
    
    print_success "Development servers started"
    print_status "Backend PID: $BACKEND_PID"
    print_status "Frontend PID: $FRONTEND_PID"
    
    echo ""
    echo "🚀 CarbonSeal is now running!"
    echo "=============================="
    echo "Frontend: http://localhost:3000"
    echo "Backend:  http://localhost:3001"
    echo "Avalanche: http://localhost:9650"
    echo ""
    echo "To stop the servers, run: kill $BACKEND_PID $FRONTEND_PID"
    echo "Or use Ctrl+C to stop this script"
    
    # Wait for user to stop
    wait
}

# Main setup function
main() {
    print_status "Starting CarbonSeal setup..."
    
    # Check prerequisites
    check_docker
    check_node
    check_npm
    
    # Start AvalancheGo
    start_avalanche
    
    # Setup applications
    setup_backend
    setup_frontend
    
    # Ask user if they want to start development servers
    echo ""
    read -p "Do you want to start the development servers now? (y/n): " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        start_dev_servers
    else
        print_status "Setup completed. You can start the servers manually:"
        echo "1. Start AvalancheGo: docker-compose up -d"
        echo "2. Start Backend: cd backend && npm run dev"
        echo "3. Start Frontend: cd frontend && npm run dev"
    fi
}

# Handle script interruption
trap 'print_status "Setup interrupted"; exit 1' INT

# Run main function
main
