const express = require('express');
const router = express.Router();
const hederaService = require('../utils/hedera');
const ipfsService = require('../utils/ipfs');
const logger = require('../utils/logger');
const fs = require('fs').promises;
const path = require('path');

// In-memory storage for demo purposes (in production, use a database)
let carbonData = {};

// Load existing data from file if it exists
const loadData = async () => {
    try {
        const data = await fs.readFile(path.join(__dirname, '../../data/carbon-data.json'), 'utf8');
        carbonData = JSON.parse(data);
    } catch (error) {
        carbonData = {};
    }
};

// Save data to file
const saveData = async () => {
    try {
        await fs.mkdir(path.join(__dirname, '../../data'), { recursive: true });
        await fs.writeFile(
            path.join(__dirname, '../../data/carbon-data.json'),
            JSON.stringify(carbonData, null, 2)
        );
    } catch (error) {
        console.error('Error saving data:', error);
    }
};

// Initialize data on startup
loadData();

// POST /api/batch - Submit manufacturing data
router.post('/batch', async (req, res) => {
    try {
        logger.info('📦 Batch submission received', { endpoint: '/batch', body: req.body });
        
        const { batchId, actor, metrics } = req.body;

        if (!batchId || !actor || !metrics) {
            logger.warn('Batch submission failed - missing required fields', { 
                provided: Object.keys(req.body),
                required: ['batchId', 'actor', 'metrics']
            });
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: batchId, actor, metrics'
            });
        }

        const message = {
            type: 'manufacturing',
            batchId,
            actor,
            metrics,
            timestamp: new Date().toISOString(),
            stage: 'manufacturing'
        };

        // Submit to Hedera
        logger.hedera('Submitting batch data to Hedera Consensus Service', { batchId, actor });
        const hederaResult = await hederaService.submitMessage(message);

        if (!hederaResult.success) {
            logger.error('Hedera submission failed', hederaResult.error, { batchId, actor });
            return res.status(500).json({
                success: false,
                error: 'Failed to submit to Hedera',
                details: hederaResult.error
            });
        }
        
        logger.hedera('Batch data successfully submitted to Hedera', {
            batchId,
            transactionId: hederaResult.transactionId,
            sequenceNumber: hederaResult.topicSequenceNumber
        });

        // Store locally
        if (!carbonData[batchId]) {
            carbonData[batchId] = {
                stages: [],
                totalCo2: 0,
                nftMinted: false,
                nftData: null
            };
        }

        carbonData[batchId].stages.push({
            ...message,
            hederaTransactionId: hederaResult.transactionId,
            hederaSequenceNumber: hederaResult.topicSequenceNumber
        });

        // Calculate CO2 from manufacturing metrics
        const manufacturingCo2 = metrics.co2Emissions || 0;
        carbonData[batchId].totalCo2 += manufacturingCo2;

        await saveData();

        const responseData = {
            success: true,
            message: 'Manufacturing data submitted successfully',
            batchId,
            hederaTransactionId: hederaResult.transactionId,
            totalCo2: carbonData[batchId].totalCo2
        };

        logger.success('Batch data processed successfully', {
            batchId,
            actor,
            co2Added: manufacturingCo2,
            totalCo2: carbonData[batchId].totalCo2,
            stages: carbonData[batchId].stages.length
        });

        res.json(responseData);

    } catch (error) {
        logger.error('Error in batch endpoint', error, { 
            body: req.body,
            endpoint: '/batch'
        });
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// POST /api/transport - Submit transport data
router.post('/transport', async (req, res) => {
    try {
        const { batchId, actor, transportDetails, co2Emissions } = req.body;

        if (!batchId || !actor || !transportDetails || co2Emissions === undefined) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: batchId, actor, transportDetails, co2Emissions'
            });
        }

        if (!carbonData[batchId]) {
            return res.status(404).json({
                success: false,
                error: 'Batch not found. Submit manufacturing data first.'
            });
        }

        const message = {
            type: 'transport',
            batchId,
            actor,
            transportDetails,
            co2Emissions,
            timestamp: new Date().toISOString(),
            stage: 'transport'
        };

        // Submit to Hedera
        const hederaResult = await hederaService.submitMessage(message);

        if (!hederaResult.success) {
            return res.status(500).json({
                success: false,
                error: 'Failed to submit to Hedera',
                details: hederaResult.error
            });
        }

        // Store locally
        carbonData[batchId].stages.push({
            ...message,
            hederaTransactionId: hederaResult.transactionId,
            hederaSequenceNumber: hederaResult.topicSequenceNumber
        });

        carbonData[batchId].totalCo2 += co2Emissions;

        await saveData();

        res.json({
            success: true,
            message: 'Transport data submitted successfully',
            batchId,
            hederaTransactionId: hederaResult.transactionId,
            totalCo2: carbonData[batchId].totalCo2
        });

    } catch (error) {
        console.error('Error in transport endpoint:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// POST /api/retail - Submit retail data
router.post('/retail', async (req, res) => {
    try {
        const { batchId, actor, retailDetails, co2Emissions } = req.body;

        if (!batchId || !actor || !retailDetails || co2Emissions === undefined) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields: batchId, actor, retailDetails, co2Emissions'
            });
        }

        if (!carbonData[batchId]) {
            return res.status(404).json({
                success: false,
                error: 'Batch not found. Submit manufacturing data first.'
            });
        }

        const message = {
            type: 'retail',
            batchId,
            actor,
            retailDetails,
            co2Emissions,
            timestamp: new Date().toISOString(),
            stage: 'retail'
        };

        // Submit to Hedera
        const hederaResult = await hederaService.submitMessage(message);

        if (!hederaResult.success) {
            return res.status(500).json({
                success: false,
                error: 'Failed to submit to Hedera',
                details: hederaResult.error
            });
        }

        // Store locally
        carbonData[batchId].stages.push({
            ...message,
            hederaTransactionId: hederaResult.transactionId,
            hederaSequenceNumber: hederaResult.topicSequenceNumber
        });

        carbonData[batchId].totalCo2 += co2Emissions;

        await saveData();

        res.json({
            success: true,
            message: 'Retail data submitted successfully',
            batchId,
            hederaTransactionId: hederaResult.transactionId,
            totalCo2: carbonData[batchId].totalCo2,
            supplyChainComplete: true
        });

    } catch (error) {
        console.error('Error in retail endpoint:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// GET /api/summary - Get aggregated data
router.get('/summary', async (req, res) => {
    try {
        const batches = Object.keys(carbonData).map(batchId => {
            const batch = carbonData[batchId];
            return {
                batchId,
                totalCo2: batch.totalCo2,
                stages: batch.stages.length,
                nftMinted: batch.nftMinted,
                nftData: batch.nftData,
                lastUpdated: batch.stages[batch.stages.length - 1]?.timestamp,
                supplyChainComplete: batch.stages.length >= 3
            };
        });

        // Sort by last updated
        batches.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));

        const totalCo2 = batches.reduce((sum, batch) => sum + batch.totalCo2, 0);
        const completedBatches = batches.filter(batch => batch.supplyChainComplete).length;

        res.json({
            success: true,
            data: {
                batches,
                summary: {
                    totalBatches: batches.length,
                    completedBatches,
                    totalCo2,
                    averageCo2PerBatch: batches.length > 0 ? totalCo2 / batches.length : 0
                }
            }
        });

    } catch (error) {
        console.error('Error in summary endpoint:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// POST /api/mint-nft/:batchId - Mint NFT certificate
router.post('/mint-nft/:batchId', async (req, res) => {
    try {
        const { batchId } = req.params;

        if (!carbonData[batchId]) {
            return res.status(404).json({
                success: false,
                error: 'Batch not found'
            });
        }

        const batch = carbonData[batchId];

        if (batch.nftMinted) {
            return res.status(400).json({
                success: false,
                error: 'NFT already minted for this batch'
            });
        }

        if (batch.stages.length < 3) {
            return res.status(400).json({
                success: false,
                error: 'Supply chain not complete. Need manufacturing, transport, and retail stages.'
            });
        }

        // Create metadata for IPFS
        const metadata = await ipfsService.createCertificateMetadata(
            batchId,
            batch.totalCo2,
            batch.stages
        );

        // Pin metadata to IPFS
        const ipfsResult = await ipfsService.pinJSONToIPFS(metadata);

        if (!ipfsResult.success) {
            return res.status(500).json({
                success: false,
                error: 'Failed to pin metadata to IPFS',
                details: ipfsResult.error
            });
        }

        // Mint NFT on Hedera
        const nftResult = await hederaService.mintNFT(
            batchId,
            ipfsResult.ipfsUri,
            batch.totalCo2
        );

        if (!nftResult.success) {
            return res.status(500).json({
                success: false,
                error: 'Failed to mint NFT',
                details: nftResult.error
            });
        }

        // Update local data
        batch.nftMinted = true;
        batch.nftData = {
            tokenId: nftResult.tokenId,
            serialNumber: nftResult.serialNumber,
            ipfsUri: ipfsResult.ipfsUri,
            gatewayUrl: ipfsResult.gatewayUrl,
            transactionId: nftResult.transactionId,
            mintedAt: new Date().toISOString()
        };

        await saveData();

        res.json({
            success: true,
            message: 'NFT minted successfully',
            batchId,
            nftData: batch.nftData
        });

    } catch (error) {
        console.error('Error in mint-nft endpoint:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

module.exports = router; 