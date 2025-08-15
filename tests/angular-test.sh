#!/bin/bash

echo "Testing logger-global - Vue"

# Dar permisos de ejecución
#chmod +x ./angular-test.sh



# Rebuild
echo "Building package..."
cd ..
npm run build
npm pack

# Test Angular
echo "Testing Angular..."
cd ./tests/angular-test
cp src/main.ts src/main.ts.backup
sed -i "s/import logger from 'logger-global'/\/\/ &/" src/main.ts
sed -i "s/logger\./\/\/ &/g" src/main.ts
npm uninstall logger-global 2>/dev/null || true
npm install ../../logger-global-1.0.0.tgz
mv src/main.ts.backup src/main.ts

# Development test mode
echo "Starting in DEVELOPMENT mode..."
echo "Expected: All logs should be visible with colors"
ng serve --port 4201 --open &
DEV_PID=$!

echo "Angular development server started (PID: $DEV_PID)"
echo "********************************************************************"
echo "********************************************************************"
echo "********************************************************************"
echo "*** Test in browser console, then press ENTER to test production ***"
echo "********************************************************************"
echo "********************************************************************"
echo "********************************************************************"
read -p "Press ENTER when development testing is complete for production testing: "

# Stop development server
kill $DEV_PID 2>/dev/null
pkill -f "ng serve" 2>/dev/null || true
sleep 2

# Production test mode
echo ""
echo "Building for Angular PRODUCTION..."

echo "Expected: Logs should be auto-muted unless explicitly enabled"
ng serve --configuration=production --port 4202 --open &
PROD_PID=$!

echo "Angular production server started (PID: $PROD_PID)"
echo "Check production behavior in console, then press ENTER to finish..."
read -p "Press ENTER when production testing is complete: "

# Stop production server
kill $PROD_PID 2>/dev/null
pkill -f "ng serve" 2>/dev/null || true

echo ""
echo "Angular testing completed!"
echo "Manual verification completed in browser console"
