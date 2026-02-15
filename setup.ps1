# Quick Start Script for Windows
# Run this script in PowerShell to set up the project

Write-Host "=====================================" -ForegroundColor Green
Write-Host "   ESGAM Platform Setup Script      " -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

# Step 1: Install Dependencies
Write-Host "Step 1: Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error installing dependencies. Please check your Node.js installation." -ForegroundColor Red
    exit 1
}

Write-Host "✓ Dependencies installed successfully!" -ForegroundColor Green
Write-Host ""

# Step 2: Generate Prisma Client
Write-Host "Step 2: Generating Prisma client..." -ForegroundColor Yellow
npx prisma generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error generating Prisma client." -ForegroundColor Red
    exit 1
}

Write-Host "✓ Prisma client generated!" -ForegroundColor Green
Write-Host ""

# Step 3: Initialize Database
Write-Host "Step 3: Initializing database..." -ForegroundColor Yellow
npm run db:push

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error pushing database schema." -ForegroundColor Red
    exit 1
}

Write-Host "✓ Database schema created!" -ForegroundColor Green
Write-Host ""

# Step 4: Seed Database
Write-Host "Step 4: Seeding database with admin user..." -ForegroundColor Yellow
npm run db:seed

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error seeding database." -ForegroundColor Red
    exit 1
}

Write-Host "✓ Database seeded successfully!" -ForegroundColor Green
Write-Host ""

# Success Message
Write-Host "=====================================" -ForegroundColor Green
Write-Host "   Setup Complete! ✓                " -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Admin Credentials:" -ForegroundColor Cyan
Write-Host "  Email: admin@esgam.com" -ForegroundColor White
Write-Host "  Password: @Abc123456" -ForegroundColor White
Write-Host ""
Write-Host "IMPORTANT: Add your logo as 'logo.png' in the public folder!" -ForegroundColor Yellow
Write-Host ""
Write-Host "To start the development server, run:" -ForegroundColor Cyan
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Then visit: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
