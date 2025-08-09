import React, { useState } from 'react';
import { 
  Loader2, 
  CheckCircle, 
  AlertCircle, 
  Factory, 
  Truck, 
  Store, 
  Award,
  X
} from 'lucide-react';
import { useApi } from '../hooks/useApi';

interface UpdateBatchFormProps {
  batch: {
    batchId: string;
    currentStage: number;
    totalCo2: number;
    stages: number;
    supplyChainComplete: boolean;
    nftMinted: boolean;
  };
  onClose: () => void;
  onSuccess: () => void;
}

export const UpdateBatchForm: React.FC<UpdateBatchFormProps> = ({ batch, onClose, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addTransport, addRetail, mintNft } = useApi();

  // Form data based on current stage
  const [transportData, setTransportData] = useState({
    actor: 'EcoLogistics Transport',
    distanceKm: 250,
    mode: 'electric truck',
    co2Emissions: 45.5,
    notes: 'Electric vehicle transport with optimal routing'
  });

  const [retailData, setRetailData] = useState({
    actor: 'GreenMart Retail Hub',
    store: 'Flagship Store Downtown',
    co2Emissions: 18.3,
    notes: 'Energy-efficient retail operations'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      if (batch.currentStage === 1) {
        // Move to Transport stage
        await addTransport({
          batchId: batch.batchId,
          actor: transportData.actor,
          transportDetails: {
            distanceKm: transportData.distanceKm,
            mode: transportData.mode
          },
          co2Emissions: transportData.co2Emissions
        });
      } else if (batch.currentStage === 3) {
        // Add retail data first, then mint NFT
        await addRetail({
          batchId: batch.batchId,
          actor: retailData.actor,
          retailDetails: {
            store: retailData.store
          },
          co2Emissions: retailData.co2Emissions
        });

        // Then mint NFT
        await mintNft(batch.batchId);
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStageInfo = () => {
    if (batch.currentStage === 1) {
      return {
        title: 'Move to Transport Stage',
        icon: <Truck className="h-6 w-6" />,
        description: 'Add transport details to move this batch to the next stage'
      };
    } else if (batch.currentStage === 3) {
      return {
        title: 'Complete Supply Chain',
        icon: <Award className="h-6 w-6" />,
        description: 'Complete retail stage and mint NFT certificate'
      };
    }
    return { title: '', icon: null, description: '' };
  };

  const stageInfo = getStageInfo();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                {stageInfo.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stageInfo.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{stageInfo.description}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Batch Info */}
          <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-blue-900 dark:text-blue-100">
                  Batch: {batch.batchId}
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  Current CO₂: {batch.totalCo2} kg
                </p>
              </div>
              <div className="text-sm text-blue-600 dark:text-blue-400">
                Stage {batch.currentStage}/3
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                <span className="text-red-700 dark:text-red-300">{error}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {batch.currentStage === 1 && (
              <div className="space-y-6">
                <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Transport Details</h5>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Transport Company
                    </label>
                    <input
                      type="text"
                      value={transportData.actor}
                      onChange={(e) => setTransportData({ ...transportData, actor: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Transport Mode
                    </label>
                    <select
                      value={transportData.mode}
                      onChange={(e) => setTransportData({ ...transportData, mode: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                    >
                      <option value="electric truck">Electric Truck</option>
                      <option value="truck">Diesel Truck</option>
                      <option value="rail">Rail</option>
                      <option value="ship">Ship</option>
                      <option value="plane">Plane</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Distance (km)
                    </label>
                    <input
                      type="number"
                      value={transportData.distanceKm}
                      onChange={(e) => setTransportData({ ...transportData, distanceKm: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                      required
                      min="0"
                      step="0.1"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      CO₂ Emissions (kg)
                    </label>
                    <input
                      type="number"
                      value={transportData.co2Emissions}
                      onChange={(e) => setTransportData({ ...transportData, co2Emissions: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                      required
                      min="0"
                      step="0.1"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={transportData.notes}
                    onChange={(e) => setTransportData({ ...transportData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white resize-none"
                  />
                </div>
              </div>
            )}

            {batch.currentStage === 3 && (
              <div className="space-y-6">
                <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Retail Details</h5>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Retail Company
                    </label>
                    <input
                      type="text"
                      value={retailData.actor}
                      onChange={(e) => setRetailData({ ...retailData, actor: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Store Location
                    </label>
                    <input
                      type="text"
                      value={retailData.store}
                      onChange={(e) => setRetailData({ ...retailData, store: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Retail CO₂ Emissions (kg)
                    </label>
                    <input
                      type="number"
                      value={retailData.co2Emissions}
                      onChange={(e) => setRetailData({ ...retailData, co2Emissions: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
                      required
                      min="0"
                      step="0.1"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={retailData.notes}
                    onChange={(e) => setRetailData({ ...retailData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-white resize-none"
                  />
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Award className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                    <div>
                      <h6 className="font-medium text-yellow-900 dark:text-yellow-100">NFT Certificate</h6>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                        After submitting retail data, a HIP-412 NFT certificate will be automatically minted with complete emissions history stored on IPFS.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center disabled:opacity-50"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : batch.currentStage === 1 ? (
                  <Truck className="h-4 w-4 mr-2" />
                ) : (
                  <Award className="h-4 w-4 mr-2" />
                )}
                {isSubmitting 
                  ? 'Processing...' 
                  : batch.currentStage === 1 
                    ? 'Move to Transport' 
                    : 'Complete & Mint NFT'
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
