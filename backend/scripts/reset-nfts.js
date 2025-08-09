#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/carbon-data.json');

console.log('🧹 Removing all NFT data...');

try {
    // Read the current data
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    
    // Reset all NFT data
    Object.keys(data).forEach(batchId => {
        if (data[batchId].nftData) {
            console.log(`  Removing NFT data for batch: ${batchId}`);
            data[batchId].nftData = null;
        }
    });
    
    // Write back to file
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    
    console.log('✅ All NFT data removed successfully!');
    console.log('💡 You can now mint fresh NFTs with real IPFS integration');
    
} catch (error) {
    console.error('❌ Error removing NFT data:', error.message);
    process.exit(1);
}