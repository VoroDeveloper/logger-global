#!/bin/bash

echo "Testing logger-global - Node"

# Dar permisos de ejecución
#chmod +x ./node-test.sh

# Rebuild
echo "Building package..."
cd ..
npm run build
npm pack

# Test Node
echo "Testing Node..."
cd tests/node-test
npm uninstall logger-global 2>/dev/null || true
npm install ../../logger-global-1.1.0.tgz

echo "=== Development Environment Tests ==="
NODE_ENV=development node test-dev.js

echo "=== Production Environment Tests ==="
NODE_ENV=production node test-prod.js

echo ""
echo "All Node tests completed!"



