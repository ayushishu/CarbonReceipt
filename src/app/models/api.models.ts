export interface BatchRequest {
  batchId: string;
  actor: string;
  metrics: {
    co2Emissions: number;
    energyConsumption?: number;
    materialsUsed?: string[];
    notes?: string;
  };
}

export interface TransportRequest {
  batchId: string;
  actor: string;
  transportDetails: {
    distanceKm: number;
    mode: 'truck' | 'rail' | 'sea' | 'air';
  };
  co2Emissions: number;
}

export interface RetailRequest {
  batchId: string;
  actor: string;
  retailDetails: {
    store: string;
  };
  co2Emissions: number;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  batchId: string;
  hederaTransactionId?: string;
  totalCo2: number;
  supplyChainComplete?: boolean;
}

export interface NftData {
  tokenId: string;
  serialNumber: number;
  ipfsUri: string;
  gatewayUrl: string;
  transactionId: string;
  mintedAt: string;
}

export interface BatchRow {
  batchId: string;
  totalCo2: number;
  stages: number;
  nftMinted: boolean;
  nftData?: NftData | null;
  lastUpdated?: string;
  supplyChainComplete: boolean;
}

export interface Summary {
  totalBatches: number;
  completedBatches: number;
  totalCo2: number;
  averageCo2PerBatch: number;
}

export interface SummaryResponse {
  success: boolean;
  data: {
    batches: BatchRow[];
    summary: Summary;
  };
}

export interface MintNftResponse {
  success: boolean;
  message: string;
  batchId: string;
  nftData: NftData;
}

export interface BatchStage {
  type: string;
  stage: string;
  timestamp: string;
  actor: string;
  co2Emissions?: number;
  metrics?: any;
  transportDetails?: any;
  retailDetails?: any;
  hederaTransactionId?: string;
  hederaSequenceNumber?: number;
}