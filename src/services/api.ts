import { API_BASE_URL } from '../config/environment';

// Types for API responses
export interface BatchMetrics {
  co2Emissions: number;
  energyConsumption: number;
  materialsUsed: string[];
  notes?: string;
}

export interface TransportDetails {
  distanceKm: number;
  mode: string;
}

export interface RetailDetails {
  store: string;
}

export interface NftData {
  tokenId: string;
  serialNumber: number;
  ipfsUri: string;
  gatewayUrl: string;
  transactionId: string;
  mintedAt: string;
}

export interface BatchData {
  batchId: string;
  totalCo2: number;
  stages: number;
  nftMinted: boolean;
  nftData: NftData | null;
  lastUpdated: string;
  supplyChainComplete: boolean;
}

export interface SummaryData {
  batches: BatchData[];
  summary: {
    totalBatches: number;
    completedBatches: number;
    totalCo2: number;
    averageCo2PerBatch: number;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  batchId?: string;
  hederaTransactionId?: string;
  totalCo2?: number;
  supplyChainComplete?: boolean;
  nftData?: NftData;
}

// API Service class
class ApiService {
  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // GET /api/summary
  async getSummary(): Promise<SummaryData> {
    const response = await this.makeRequest<ApiResponse<SummaryData>>('/summary');
    return response.data!;
  }

  // POST /api/batch
  async createBatch(data: {
    batchId: string;
    actor: string;
    metrics: BatchMetrics;
  }): Promise<ApiResponse> {
    return this.makeRequest('/batch', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // POST /api/transport
  async addTransport(data: {
    batchId: string;
    actor: string;
    transportDetails: TransportDetails;
    co2Emissions: number;
  }): Promise<ApiResponse> {
    return this.makeRequest('/transport', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // POST /api/retail
  async addRetail(data: {
    batchId: string;
    actor: string;
    retailDetails: RetailDetails;
    co2Emissions: number;
  }): Promise<ApiResponse> {
    return this.makeRequest('/retail', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // POST /api/mint-nft/:batchId
  async mintNft(batchId: string): Promise<ApiResponse> {
    return this.makeRequest(`/mint-nft/${batchId}`, {
      method: 'POST',
    });
  }
}

export const apiService = new ApiService();
