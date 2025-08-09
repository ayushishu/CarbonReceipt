import { useState, useEffect, useCallback } from 'react';
import { 
  apiService, 
  SummaryData, 
  ApiResponse, 
  BatchMetrics,
  TransportDetails,
  RetailDetails 
} from '../services/api';

export interface CreateBatchData {
  batchId: string;
  actor: string;
  metrics: BatchMetrics;
}

export interface AddTransportData {
  batchId: string;
  actor: string;
  transportDetails: TransportDetails;
  co2Emissions: number;
}

export interface AddRetailData {
  batchId: string;
  actor: string;
  retailDetails: RetailDetails;
  co2Emissions: number;
}

export interface UseApiReturn {
  summary: SummaryData | null;
  loading: boolean;
  error: string | null;
  refreshSummary: () => Promise<void>;
  createBatch: (data: CreateBatchData) => Promise<ApiResponse>;
  addTransport: (data: AddTransportData) => Promise<ApiResponse>;
  addRetail: (data: AddRetailData) => Promise<ApiResponse>;
  mintNft: (batchId: string) => Promise<ApiResponse>;
}

export const useApi = (): UseApiReturn => {
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshSummary = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getSummary();
      setSummary(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch summary');
      console.error('Error fetching summary:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createBatch = useCallback(async (data: CreateBatchData): Promise<ApiResponse> => {
    const response = await apiService.createBatch(data);
    await refreshSummary(); // Refresh data after successful creation
    return response;
  }, [refreshSummary]);

  const addTransport = useCallback(async (data: AddTransportData): Promise<ApiResponse> => {
    const response = await apiService.addTransport(data);
    await refreshSummary(); // Refresh data after successful addition
    return response;
  }, [refreshSummary]);

  const addRetail = useCallback(async (data: AddRetailData): Promise<ApiResponse> => {
    const response = await apiService.addRetail(data);
    await refreshSummary(); // Refresh data after successful addition
    return response;
  }, [refreshSummary]);

  const mintNft = useCallback(async (batchId: string): Promise<ApiResponse> => {
    const response = await apiService.mintNft(batchId);
    await refreshSummary(); // Refresh data after successful minting
    return response;
  }, [refreshSummary]);

  // Load initial data
  useEffect(() => {
    refreshSummary();
  }, [refreshSummary]);

  return {
    summary,
    loading,
    error,
    refreshSummary,
    createBatch,
    addTransport,
    addRetail,
    mintNft,
  };
};
