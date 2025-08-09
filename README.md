# CarbonReceipt - Supply Chain Carbon Tracking on Hedera

**"Finally, the receipts."**

A comprehensive supply chain carbon emissions tracking platform built for the Hedera Hello Future: Origins Hackathon 2025. CarbonReceipt transforms sustainability claims into cryptographic proof by recording every production and transport step on Hedera's enterprise blockchain, computing batch-level CO2 emissions, and issuing verifiable NFT certificates when sustainability targets are met.

Demo:-
https://www.loom.com/share/441d1e6ddfa244bfb742ec756f50e96a?sid=5a70a66a-2184-4774-a407-4a824adeaa0a

## Problem Statement

Modern supply chains face critical challenges in carbon accountability:
- Lack of transparent emissions tracking across manufacturing, transport, and retail stages
- Difficulty in verifying sustainability claims without trusted third-party verification
- Absence of immutable records for regulatory compliance and consumer trust
- Manual processes that are prone to errors and manipulation

## Solution Overview

CarbonReceipt leverages Hedera's enterprise-grade blockchain infrastructure to provide:

**Transparent Tracking**: Real-time recording of emissions data at each supply chain stage with tamper-proof timestamps using Hedera Consensus Service.

**Verifiable Certificates**: HIP-412 compliant NFTs minted through Hedera Token Service (HTS) with metadata stored on IPFS, providing permanent proof of sustainability achievements.

**Automated Compliance**: Pre-configured support for major ESG reporting standards including TCFD, SASB, and EU Taxonomy requirements.

**Enterprise Integration**: Production-ready REST API enabling seamless integration with existing enterprise resource planning systems.

## Architecture

### Blockchain Infrastructure
- **Hedera Consensus Service**: Ensures sub-second finality for all emissions data with predictable low fees
- **Hedera Token Service**: Native NFT minting following HIP-412 standard
- **IPFS Integration**: Decentralized storage for certificate metadata ensuring permanent accessibility
- **Carbon-Negative Operations**: Powered by Hedera's carbon-negative network

### Technical Stack

**Backend Services**
- Node.js with Express framework
- Hedera SDK integration for blockchain operations
- IPFS client for metadata storage
- Comprehensive API with OpenAPI documentation
- Production logging and monitoring

**Frontend Application**
- React with TypeScript for type safety
- Vite build system for optimal performance
- Tailwind CSS for responsive design
- Real-time data synchronization
- Progressive Web App capabilities

**Data Flow**
1. Manufacturing partners input emissions data via API or dashboard
2. Transport companies add logistics emissions and route optimization data
3. Retail partners complete final stage emissions reporting
4. System automatically calculates total batch CO2 footprint
5. NFT certificate minted when sustainability criteria are met
6. Immutable certificate stored on IPFS with Hedera blockchain verification

## Key Features

### Live Dashboard
- Real-time batch monitoring with comprehensive emissions analytics
- Supply chain flow visualization showing progress through manufacturing, transport, and retail stages
- Interactive batch management with detailed emissions breakdowns
- Export capabilities for regulatory reporting

### API-First Architecture
- RESTful endpoints for all supply chain operations
- Batch creation, transport tracking, and retail completion
- Automated NFT minting with configurable sustainability thresholds
- Webhook support for real-time notifications

### NFT Certificate System
- HIP-412 compliant NFTs with rich metadata
- IPFS storage ensuring permanent certificate availability
- Hedera Explorer integration for public verification
- Automated minting when sustainability targets are achieved

### Enterprise Features
- Multi-tenant architecture supporting multiple supply chain partners
- Role-based access control for different stakeholder permissions
- Bulk operations for high-volume batch processing
- Integration-ready APIs for ERP system connectivity

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Hedera testnet account with HBAR balance
- IPFS node access or Pinata API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ayushishu/CarbonReceipt.git
cd CarbonReceipt
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Configure environment variables:
```bash
cp env.example .env
# Edit .env with your Hedera credentials
```

4. Install frontend dependencies:
```bash
cd ../
npm install
```

5. Start the services:
```bash
# Backend (Terminal 1)
cd backend && npm start

# Frontend (Terminal 2)
npm run dev
```

The application will be available at `http://localhost:5173` with the API running on `http://localhost:3000`.

### Environment Configuration

Required environment variables for production deployment:

```env
HEDERA_ACCOUNT_ID=your_account_id
HEDERA_PRIVATE_KEY=your_private_key
HEDERA_NETWORK=testnet
IPFS_API_KEY=your_pinata_api_key
NFT_CONTRACT_ID=deployed_contract_id
TOPIC_ID=consensus_topic_id
```

## API Documentation

### Core Endpoints

**POST /api/batch**
Create a new batch with manufacturing emissions data
```json
{
  "batchId": "BATCH-2025-001",
  "actor": "GreenTech Manufacturing Co.",
  "metrics": {
    "co2Emissions": 145.7,
    "energyConsumption": 580,
    "materialsUsed": ["Recycled aluminum", "Organic cotton"]
  }
}
```

**POST /api/transport**
Add transport stage emissions
```json
{
  "batchId": "BATCH-2025-001",
  "actor": "EcoLogistics Transport",
  "transportDetails": {
    "distanceKm": 350,
    "mode": "electric truck"
  },
  "co2Emissions": 28.5
}
```

**POST /api/retail**
Complete retail stage
```json
{
  "batchId": "BATCH-2025-001",
  "actor": "GreenMart Retail Hub",
  "retailDetails": {
    "store": "Flagship Store Downtown"
  },
  "co2Emissions": 15.2
}
```

**POST /api/mint-nft/:batchId**
Mint NFT certificate for completed supply chain

**GET /api/summary**
Retrieve all batches with comprehensive analytics

## Hackathon Submission Details

### Innovation Highlights

**Hedera-Native Implementation**: Built specifically for Hedera's enterprise blockchain with full utilization of Consensus Service, Token Service, and Smart Contracts.

**Real-World Application**: Addresses actual supply chain transparency challenges faced by enterprises seeking ESG compliance.

**Production-Ready Architecture**: Includes comprehensive error handling, logging, monitoring, and security features suitable for enterprise deployment.

**Scalable Design**: Multi-tenant architecture supporting thousands of supply chain partners with high-throughput batch processing.

### Business Impact

**Regulatory Compliance**: Automated support for emerging carbon reporting regulations across jurisdictions.

**Consumer Trust**: Verifiable sustainability claims accessible through public blockchain verification.

**Supply Chain Optimization**: Data-driven insights for reducing emissions across manufacturing and logistics operations.

**Market Differentiation**: Blockchain-verified sustainability credentials for competitive advantage.

### Technical Excellence

**Gas Efficiency**: Optimized smart contract interactions minimizing transaction costs.

**Security First**: Comprehensive input validation, rate limiting, and secure key management.

**Performance**: Sub-second response times with efficient database queries and caching strategies.

**Monitoring**: Production-grade logging, metrics collection, and alerting systems.

## Future Roadmap

### Phase 1: Enhanced Analytics
- Advanced emissions forecasting using machine learning
- Carbon offset marketplace integration
- Real-time emissions monitoring via IoT sensors

### Phase 2: Enterprise Expansion
- Multi-blockchain support for supply chain interoperability
- Advanced reporting dashboard with custom analytics
- Mobile application for field data collection

### Phase 3: Ecosystem Development
- Third-party verification partner integrations
- Regulatory body API connections
- Consumer-facing verification portal

## Contributing

We welcome contributions to CarbonReceipt. Please read our contributing guidelines and submit pull requests for review.

### Development Setup

1. Fork the repository
2. Create a feature branch from main
3. Implement changes with comprehensive tests
4. Submit pull request with detailed description

## License

This project is licensed under the MIT License - see the LICENSE file for complete details.

## Contact

For questions about this hackathon submission or collaboration opportunities:

- **GitHub**: [https://github.com/ayushishu/CarbonReceipt](https://github.com/ayushishu/CarbonReceipt)
- **Demo**: Access the live application at the provided hackathon submission URL
- **Technical Documentation**: Comprehensive API documentation available at `/api/docs`

Built with commitment to sustainability and blockchain innovation for Hedera Hello Future: Origins Hackathon 2025.
