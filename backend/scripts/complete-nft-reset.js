#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/carbon-data.json');

console.log('🧹 Complete NFT Reset - Removing all NFT data and flags...');

try {
    // Read the current data
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    
    // Reset all NFT data and flags
    Object.keys(data).forEach(batchId => {
        const batch = data[batchId];
        let changes = [];
        
        if (batch.nftData) {
            batch.nftData = null;
            changes.push('NFT data');
        }
        
        if (batch.nftMinted) {
            batch.nftMinted = false;
            changes.push('nftMinted flag');
        }
        
        if (changes.length > 0) {
            console.log(`  ✅ Reset ${batchId}: ${changes.join(' + ')}`);
        }
    });
    
    // Write back to file
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    
    console.log('');
    console.log('🎉 Complete NFT reset successful!');
    console.log('📋 What was reset:');
    console.log('   • All NFT certificate data removed');
    console.log('   • All nftMinted flags set to false');
    console.log('   • Supply chain data preserved');
    console.log('');
    console.log('✨ You can now mint fresh NFTs for any complete batch!');
    
} catch (error) {
    console.error('❌ Error during NFT reset:', error.message);
    process.exit(1);
}