const { Client, TopicCreateTransaction, PrivateKey, AccountId } = require('@hashgraph/sdk');
require('dotenv').config();

async function createTopic() {
    try {
        // Initialize the Hedera client
        const client = Client.forTestnet();
        
        // Handle hex-encoded private key (with or without 0x prefix)
        let privateKey = process.env.OPERATOR_KEY;
        if (privateKey.startsWith('0x')) {
            privateKey = privateKey.substring(2);
        }
        
        client.setOperator(
            AccountId.fromString(process.env.OPERATOR_ID),
            PrivateKey.fromStringECDSA(privateKey)
        );

        console.log('Creating Hedera Consensus Service topic...');

        // Create a new topic
        const transaction = new TopicCreateTransaction()
            .setTopicMemo('GreenSupply Carbon Ledger - Supply Chain Tracking');

        // Sign and execute the transaction
        const response = await transaction.execute(client);
        const receipt = await response.getReceipt(client);

        const topicId = receipt.topicId;
        
        console.log('\n✅ Topic created successfully!');
        console.log(`📋 Topic ID: ${topicId}`);
        console.log('\n📝 Add this to your .env file:');
        console.log(`HEDERA_TOPIC_ID=${topicId}`);
        
        return topicId;

    } catch (error) {
        console.error('❌ Error creating topic:', error);
        throw error;
    }
}

// Run the script
if (require.main === module) {
    createTopic()
        .then(() => {
            console.log('\n🎉 Topic creation completed!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('\n💥 Failed to create topic:', error);
            process.exit(1);
        });
}

module.exports = { createTopic }; 