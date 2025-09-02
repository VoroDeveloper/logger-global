#!/bin/bash

set -e

# Rename the current README for GitHub
mv README.md README-GITHUB.md

# Rename the README-NPM.md for npm usage
mv README-NPM.md README.md

echo "README prepared for npm"

echo "beginning npm publish process..."

# Publish the package to npm (uncomment to publish)
#npm publish

echo "ending npm publish process"

# Restore original names
mv README.md README-NPM.md
mv README-GITHUB.md README.md

echo "README restored for GitHub"

echo "npm publish completed and README restored"

