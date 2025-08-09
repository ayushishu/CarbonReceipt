const axios = require('axios');
const logger = require('./logger');
require('dotenv').config();

class IPFSService {
    constructor() {
        this.pinataApiKey = process.env.PINATA_KEY;
        this.pinataSecretKey = process.env.PINATA_SECRET;
        this.baseUrl = 'https://api.pinata.cloud';
        
        // Check for test mode - only use test mode if credentials are actually invalid
        this.testMode = (
            !this.pinataApiKey || 
            !this.pinataSecretKey || 
            this.pinataApiKey === 'test-key' ||
            this.pinataApiKey.length < 10 ||
            this.pinataSecretKey.length < 20
        );
        
        if (this.testMode) {
            logger.warn('IPFS service running in test mode - operations will be simulated');
        }
    }

    async pinJSONToIPFS(jsonData) {
        try {
            // Test mode simulation
            if (this.testMode) {
                const demoHash = 'QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG';
                
                logger.ipfs('Simulating IPFS pinning (Test Mode)', {
                    dataKeys: Object.keys(jsonData),
                    batchId: jsonData.batchId,
                    totalCo2: jsonData.totalCo2,
                    demoHash
                });

                return {
                    success: true,
                    ipfsHash: demoHash,
                    ipfsUri: `ipfs://${demoHash}`,
                    gatewayUrl: `https://gateway.pinata.cloud/ipfs/${demoHash}`,
                    testMode: true
                };
            }

            if (!this.pinataApiKey || !this.pinataSecretKey) {
                throw new Error('Pinata API credentials not configured. Please set PINATA_KEY and PINATA_SECRET in your .env file');
            }

            const data = JSON.stringify({
                pinataContent: jsonData,
                pinataMetadata: {
                    name: `Carbon Certificate - Batch ${jsonData.batchId || 'Unknown'}`,
                    keyvalues: {
                        batchId: jsonData.batchId || 'unknown',
                        totalCo2: jsonData.totalCo2?.toString() || '0',
                        type: 'carbon-certificate'
                    }
                }
            });

            const config = {
                method: 'POST',
                url: `${this.baseUrl}/pinning/pinJSONToIPFS`,
                headers: {
                    'Content-Type': 'application/json',
                    'pinata_api_key': this.pinataApiKey,
                    'pinata_secret_api_key': this.pinataSecretKey
                },
                data: data
            };

            logger.ipfs('Pinning JSON to IPFS via Pinata', {
                dataKeys: Object.keys(jsonData),
                batchId: jsonData.batchId,
                totalCo2: jsonData.totalCo2
            });

            const response = await axios(config);
            const ipfsHash = response.data.IpfsHash;

            logger.ipfs('Successfully pinned to IPFS', {
                ipfsHash,
                ipfsUri: `ipfs://${ipfsHash}`,
                gatewayUrl: `https://gateway.pinata.cloud/ipfs/${ipfsHash}`,
                pinSize: response.data.PinSize,
                timestamp: response.data.Timestamp
            });

            return {
                success: true,
                ipfsHash: ipfsHash,
                ipfsUri: `ipfs://${ipfsHash}`,
                gatewayUrl: `https://gateway.pinata.cloud/ipfs/${ipfsHash}`,
                pinSize: response.data.PinSize,
                timestamp: response.data.Timestamp
            };
        } catch (error) {
            console.error('Error pinning to IPFS:', error.response?.data || error.message);
            return {
                success: false,
                error: error.response?.data || error.message
            };
        }
    }

    async createCertificateMetadata(batchId, totalCo2, stages) {
        const metadata = {
            name: `GreenSupply Carbon Certificate - ${batchId}`,
            description: `Carbon emission certificate for supply chain batch ${batchId}`,
            image: "https://gateway.pinata.cloud/ipfs/QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG", // Placeholder green certificate image
            attributes: [
                {
                    trait_type: "Batch ID",
                    value: batchId
                },
                {
                    trait_type: "Total CO₂ Emissions",
                    value: `${totalCo2} kg`,
                    max_value: 1000
                },
                {
                    trait_type: "Certificate Type",
                    value: "Carbon Footprint"
                },
                {
                    trait_type: "Supply Chain Stages",
                    value: stages.length
                },
                {
                    trait_type: "Issued Date",
                    value: new Date().toISOString().split('T')[0]
                }
            ],
            external_url: `https://greensupply.com/certificate/${batchId}`,
            background_color: "00ff00",
            animation_url: `https://gateway.pinata.cloud/ipfs/${batchId}`
        };

        return metadata;
    }
}

module.exports = new IPFSService(); 