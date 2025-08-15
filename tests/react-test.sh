#!/bin/bash

echo "Testing logger-global - React"

# Dar permisos de ejecución
#chmod +x ./react-test.sh

# Rebuild
echo "Building package..."
cd ..
npm run build
npm pack

# Test React
echo "Testing React..."
cd tests/react-test
npm uninstall logger-global 2>/dev/null
npm install ../../logger-global-1.0.0.tgz

echo ""
echo "=== Starting React Development Server ==="
echo "  Opening browser at http://localhost:5173"
echo "  Manual testing instructions:"
echo "    1. Check browser console for log output"
echo "    2. Test all buttons (Test All Logs, Change Level, etc.)"
echo "    3. Verify theme detection (light/dark mode)"
echo "    4. Check environment detection"
echo ""

# Development test mode
echo "Starting in DEVELOPMENT mode..."
echo "Expected: All logs should be visible with colors"
npm run dev &
DEV_PID=$!

echo "React development server started (PID: $DEV_PID)"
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
sleep 2

# Production test mode
echo ""
echo "Building for React PRODUCTION..."
npm run build

echo "Starting production preview..."
echo "Expected: Logs should be auto-muted unless explicitly enabled"
npm run preview &
PREVIEW_PID=$!

echo "React production server started (PID: $PREVIEW_PID)"
echo "Check production behavior in console, then press ENTER to finish..."
read -p "Press ENTER when production testing is complete: "

# Stop production server
kill $PREVIEW_PID 2>/dev/null

echo ""
echo "React testing completed!"
echo "Manual verification completed in browser console"
