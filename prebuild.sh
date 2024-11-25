#!/bin/sh

# Extract the name and version information
NAME=$(node -p "require('./package.json').name")
VERSION=$(node -p "require('./package.json').version")
dependencies=$(node -e "const {dependencies} = require('./package.json'); console.log(JSON.stringify(dependencies));")
mfVersion=$(node -e "const {mfVersion} = require('./config/microfrontend-version'); console.log(JSON.stringify(mfVersion));")


# Create the release_metadata.json file
echo "{\"name\":\"$NAME\",\"version\":\"$VERSION\", \"mfVersion\":$mfVersion, \"dependencies\":$dependencies }" > release_metadata.json
