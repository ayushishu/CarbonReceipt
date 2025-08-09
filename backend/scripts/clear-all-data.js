#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/carbon-data.json');

console.log('🧹 Clearing ALL batch data...');

try {
    // Create empty data structure
    const cleanData = {};
    
    // Write empty data to file
    fs.writeFileSync(dataPath, JSON.stringify(cleanData, null, 2));
    
    console.log('');
    console.log('🎉 All batch data cleared successfully!');
    console.log('📋 What was removed:');
    console.log('   • All batch records deleted');
    console.log('   • All supply chain data cleared');
    console.log('   • All NFT data removed');
    console.log('   • All transport records cleared');
    console.log('   • All retail records cleared');
    console.log('');
    console.log('✨ You now have a completely clean slate!');
    console.log('💡 Ready to create fresh batches for testing');
    
} catch (error) {
    console.error('❌ Error clearing data:', error.message);
    process.exit(1);
}