// Script to dynamically generate inventory.txt
const fs = require('fs');
const path = require('path');

function generateInventory(directory, outputFile) {
    const files = fs.readdirSync(directory, { withFileTypes: true });
    const inventory = files.map(file => file.isDirectory() ? `${file.name}/` : file.name);
    fs.writeFileSync(outputFile, inventory.join('\n'), 'utf8');
}

const repoPath = path.resolve(__dirname);
const inventoryFile = path.join(repoPath, 'inventory.txt');

generateInventory(repoPath, inventoryFile);
console.log('Inventory file generated successfully.');