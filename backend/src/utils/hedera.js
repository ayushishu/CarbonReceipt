const { Client, TopicMessageSubmitTransaction, PrivateKey, AccountId, TokenCreateTransaction, TokenType, TokenSupplyType, TokenMintTransaction, Status } = require('@hashgraph/sdk');
const logger = require('./logger');
require('dotenv').config();

class HederaService {
    constructor() {
        try {
            if (!process.env.OPERATOR_ID || !process.env.OPERATOR_KEY) {
                logger.warn('Hedera credentials not found. Running in test mode.', {
                    hasOperatorId: !!process.env.OPERATOR_ID,
                    hasOperatorKey: !!process.env.OPERATOR_KEY
                });
                this.client = null;
                this.testMode = true;
                return;
            }

            // Check if we're in test mode (invalid credentials)
            if (process.env.OPERATOR_KEY === 'test-key-placeholder' || process.env.NODE_ENV === 'test') {
                logger.warn('Running in test mode - Hedera operations will be simulated');
                this.client = null;
                this.testMode = true;
                this.topicId = process.env.HEDERA_TOPIC_ID;
                this.contractId = process.env.CONTRACT_ID;
                return;
            }

            this.client = Client.forTestnet();
            
            // Handle hex-encoded private key (with or without 0x prefix)
            let privateKey = process.env.OPERATOR_KEY;
            if (privateKey.startsWith('0x')) {
                privateKey = privateKey.substring(2);
            }
            
            this.client.setOperator(
                AccountId.fromString(process.env.OPERATOR_ID),
                PrivateKey.fromStringECDSA(privateKey)
            );
            this.topicId = process.env.HEDERA_TOPIC_ID;
            this.contractId = process.env.CONTRACT_ID;
            this.testMode = false;
            
            logger.hedera('Hedera client initialized successfully', {
                operatorId: process.env.OPERATOR_ID,
                topicId: this.topicId,
                contractId: this.contractId
            });
        } catch (error) {
            logger.error('Failed to initialize Hedera client, falling back to test mode', error);
            this.client = null;
            this.testMode = true;
        }
    }

    async submitMessage(messageData) {
        try {
            // Test mode simulation
            if (this.testMode || !this.client) {
                const mockTransactionId = `0.0.${Math.floor(Math.random() * 1000000)}@${Date.now()}`;
                const mockSequenceNumber = Math.floor(Math.random() * 1000);

                logger.hedera('Simulating HCS message submission (Test Mode)', {
                    topicId: this.topicId || 'test-topic',
                    messageType: messageData.type,
                    batchId: messageData.batchId,
                    actor: messageData.actor,
                    stage: messageData.stage
                });

                return {
                    success: true,
                    transactionId: mockTransactionId,
                    topicSequenceNumber: mockSequenceNumber.toString(),
                    timestamp: new Date().toISOString(),
                    testMode: true
                };
            }

            if (!this.topicId) {
                throw new Error('Hedera topic ID not configured. Please set HEDERA_TOPIC_ID in your .env file');
            }

            const message = {
                type: messageData.type || 'supply_chain',
                batchId: messageData.batchId,
                actor: messageData.actor,
                stage: messageData.stage,
                data: messageData.data || {},
                timestamp: new Date().toISOString()
            };

            logger.hedera('Submitting message to Hedera Consensus Service', {
                topicId: this.topicId,
                messageType: message.type,
                batchId: message.batchId,
                actor: message.actor,
                stage: message.stage
            });

            // Submit message to HCS
            const transaction = await new TopicMessageSubmitTransaction()
                .setTopicId(this.topicId)
                .setMessage(JSON.stringify(message))
                .execute(this.client);

            // Get the receipt
            const receipt = await transaction.getReceipt(this.client);
            const transactionStatus = receipt.status;
            const topicSequenceNumber = receipt.topicSequenceNumber;

            if (transactionStatus !== Status.Success) {
                throw new Error(`Transaction failed with status: ${transactionStatus}`);
            }

            logger.hedera('Successfully submitted message to HCS', {
                transactionId: transaction.transactionId.toString(),
                topicSequenceNumber: topicSequenceNumber.toString(),
                status: transactionStatus.toString()
            });

            return {
                success: true,
                transactionId: transaction.transactionId.toString(),
                topicSequenceNumber: topicSequenceNumber.toString(),
                timestamp: new Date().toISOString(),
                status: transactionStatus.toString()
            };
        } catch (error) {
            logger.error('Error submitting message to HCS', error, {
                topicId: this.topicId,
                messageType: messageData?.type,
                batchId: messageData?.batchId
            });
            return {
                success: false,
                error: error.message
            };
        }
    }

    async mintNFT(batchId, metadataUri, totalCo2) {
        try {
            // Test mode simulation
            if (this.testMode || !this.client) {
                const mockTokenId = `0.0.${Math.floor(Math.random() * 1000000)}`;
                const mockSerialNumber = Math.floor(Math.random() * 1000);
                const mockTransactionId = `0.0.${Math.floor(Math.random() * 1000000)}@${Date.now()}`;

                logger.hedera('Simulating NFT minting (Test Mode)', {
                    batchId,
                    totalCo2: `${totalCo2}kg CO₂`,
                    metadataUri,
                    mockTokenId,
                    mockSerialNumber
                });

                return {
                    success: true,
                    tokenId: mockTokenId,
                    serialNumber: mockSerialNumber.toString(),
                    transactionId: mockTransactionId,
                    timestamp: new Date().toISOString(),
                    testMode: true
                };
            }

            // Use existing token ID or create a new one
            let tokenId = process.env.NFT_TOKEN_ID;
            
            if (!tokenId) {
                logger.hedera('Creating new NFT token for carbon certificates');
                
                // Handle hex-encoded private key for NFT token creation
                let privateKey = process.env.OPERATOR_KEY;
                if (privateKey.startsWith('0x')) {
                    privateKey = privateKey.substring(2);
                }
                const supplyKey = PrivateKey.fromStringECDSA(privateKey);
                const adminKey = PrivateKey.fromStringECDSA(privateKey);
                
                // Create NFT token
                const tokenCreateTx = await new TokenCreateTransaction()
                    .setTokenName("GreenSupply Carbon Certificate")
                    .setTokenSymbol("GSCC")
                    .setTokenType(TokenType.NonFungibleUnique)
                    .setSupplyType(TokenSupplyType.Infinite)
                    .setTreasuryAccountId(AccountId.fromString(process.env.OPERATOR_ID))
                    .setSupplyKey(supplyKey)
                    .setAdminKey(adminKey)
                    .execute(this.client);

                const tokenCreateReceipt = await tokenCreateTx.getReceipt(this.client);
                tokenId = tokenCreateReceipt.tokenId.toString();
                
                logger.hedera('NFT token created successfully', {
                    tokenId,
                    transactionId: tokenCreateTx.transactionId.toString()
                });
                
                // Note: In production, you should save this tokenId to your .env file
                console.log(`\n🎯 IMPORTANT: Add this to your .env file:\nNFT_TOKEN_ID=${tokenId}\n`);
            }

            // Mint NFT with metadata
            logger.hedera('Minting carbon certificate NFT', {
                batchId,
                totalCo2: `${totalCo2}kg CO₂`,
                metadataUri,
                tokenId
            });

            const mintTx = await new TokenMintTransaction()
                .setTokenId(tokenId)
                .setMetadata([Buffer.from(metadataUri)])
                .execute(this.client);

            const mintReceipt = await mintTx.getReceipt(this.client);
            const serialNumbers = mintReceipt.serials;
            
            if (mintReceipt.status !== Status.Success) {
                throw new Error(`NFT minting failed with status: ${mintReceipt.status}`);
            }

            logger.hedera('Successfully minted carbon certificate NFT', {
                tokenId,
                serialNumber: serialNumbers[0].toString(),
                transactionId: mintTx.transactionId.toString(),
                batchId,
                metadataUri
            });

            return {
                success: true,
                tokenId: tokenId,
                serialNumber: serialNumbers[0].toString(),
                transactionId: mintTx.transactionId.toString(),
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            logger.error('Error minting NFT', error, {
                batchId,
                metadataUri,
                totalCo2
            });
            return {
                success: false,
                error: error.message
            };
        }
    }

    async getAccountBalance() {
        try {
            if (!this.client) {
                throw new Error('Hedera client not initialized');
            }
            
            const balance = await this.client.getAccountBalance(AccountId.fromString(process.env.OPERATOR_ID));
            logger.hedera('Retrieved account balance', {
                operatorId: process.env.OPERATOR_ID,
                balance: balance.hbars.toString()
            });
            return balance.hbars.toString();
        } catch (error) {
            logger.error('Error getting account balance', error);
            return '0';
        }
    }
}

module.exports = new HederaService(); 