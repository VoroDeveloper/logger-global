#!/bin/bash

echo "Testing logger-global - Angular"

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
npm uninstall logger-global 2>/dev/null || true
npm install ../../logger-global-1.1.0.tgz

echo ""
echo "=== Starting Angular Development Server ==="
echo "  Opening browser at http://localhost:nnnn"
echo "  Manual testing instructions:"
echo "    1. Check browser console for log output"
echo "    2. Test all buttons (Test All Logs, Change Level, etc.)"
echo "    3. Verify theme detection (light/dark mode)"
echo "    4. Check environment detection"
echo ""

# Development test mode
echo "Starting in DEVELOPMENT mode..."
echo "Expected: All logs should be visible with colors"
ng serve --port 4200 --open &
DEV_PID=$!

echo "Angular development server started (PID: $DEV_PID)"
echo "********************************************************************"
echo "*** Test in browser console, then press ENTER to test production ***"
echo "********************************************************************"
read -p "Press ENTER when development testing is complete for production testing: "

# Stop development server
kill $DEV_PID 2>/dev/null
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
sleep 2

echo ""
echo "Angular testing completed!"
echo "Manual verification completed in browser console"
