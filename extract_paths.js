const fs = require('fs');
const path = require('path');

const componentPath = 'src/components/BangladeshMap/BangladeshMap.jsx';
const dataPath = 'src/data/data.js';
const outputPath = 'src/data/mapPaths.js';

// Read component file
const componentContent = fs.readFileSync(componentPath, 'utf8');

// Extract paths
const pathRegex = /<path[^>]*id="([^"]+)"[^>]*d="([^"]+)"[^>]*>/g;
const paths = [];
let match;

while ((match = pathRegex.exec(componentContent)) !== null) {
  paths.push({
    id: match[1],
    d: match[2]
  });
}

console.log(`Found ${paths.length} paths.`);

// Read data file to get divisions
// Since data.js is an ES6 module, we'll manually parse it essentially
const dataContent = fs.readFileSync(dataPath, 'utf8');
const divisionMap = {};

// Simple regex to find the object keys and their division property
// This assumes structure like: key: { ... division: "Name", ... }
// We can loop through the lines to find keys and then the division field
const lines = dataContent.split('\n');
let currentKey = null;

lines.forEach(line => {
  const keyMatch = line.match(/^\s*(\w+):\s*{/);
  if (keyMatch) {
    currentKey = keyMatch[1];
  }
  
  if (currentKey) {
    const divMatch = line.match(/division:\s*"([^"]+)"/);
    if (divMatch) {
      divisionMap[currentKey] = divMatch[1];
    }
  }
});

// Combine
const combinedData = paths.map(p => ({
  id: p.id,
  d: p.d,
  division: divisionMap[p.id] || 'Unknown'
}));

// Generate file content
const fileContent = `export const mapPaths = ${JSON.stringify(combinedData, null, 2)};`;

fs.writeFileSync(outputPath, fileContent);
console.log(`Wrote ${combinedData.length} items to ${outputPath}`);
