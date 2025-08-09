import React, { useState } from 'react';
import { 
  Loader2, 
  CheckCircle, 
  AlertCircle, 
  Factory, 
  Truck, 
  Store, 
  Award 
} from 'lucide-react';
import { useApi } from '../hooks/useApi';

interface CompleteSupplyChainDemoProps {
  onClose: () => void;
}

export const CompleteSupplyChainDemo: React.FC<CompleteSupplyChainDemoProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [batchId] = useState(`BATCH-${Date.now()}`);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [nftMinted, setNftMinted] = useState(false);
  const [nftData, setNftData] = useState<{
    tokenId?: string;
    serialNumber?: number;
    ipfsUri?: string;
    gatewayUrl?: string;
    transactionId?: string;
  } | null>(null);
  
  // Form data for all stages
  const [manufacturingData, setManufacturingData] = useState({
    actor: 'GreenTech Manufacturing Co.',
    co2Emissions: 145.7,
    energyConsumption: 580,
    materialsUsed: 'Recycled aluminum, Organic cotton, Sustainable plastics',
    notes: 'Low-carbon manufacturing process with renewable energy'
  });

  const [transportData, setTransportData] = useState({
    actor: 'EcoLogistics Transport',
    distanceKm: 350,
    mode: 'electric truck',
    co2Emissions: 28.5,
    notes: 'Electric vehicle transport with optimal routing'
  });

  const [retailData, setRetailData] = useState({
    actor: 'GreenMart Retail Hub',
    store: 'Flagship Store Downtown',
    co2Emissions: 12.3,
    notes: 'Energy-efficient retail operations with solar power'
  });

  // Calculate sub-stages dynamically based on main stage emissions
  const getManufacturingSubStages = () => {
    const total = manufacturingData.co2Emissions;
    return {
      rawMaterialExtraction: { 
        co2: (total * 0.31).toFixed(1), // ~31% of manufacturing emissions
        notes: 'Sustainable sourcing with minimal environmental impact' 
      },
      processing: { 
        co2: (total * 0.46).toFixed(1), // ~46% of manufacturing emissions
        notes: 'Energy-efficient processing using renewable power' 
      },
      assembly: { 
        co2: (total * 0.23).toFixed(1), // ~23% of manufacturing emissions
        notes: 'Automated assembly line with waste reduction' 
      }
    };
  };

  const getTransportSubStages = () => {
    const total = transportData.co2Emissions;
    const mode = transportData.mode.toLowerCase();
    
    // Adjust percentages based on transport mode
    const isElectric = mode.includes('electric');
    const packagingFactor = 0.18; // 18%
    const loadingFactor = 0.10; // 10%
    const transitFactor = isElectric ? 0.65 : 0.75; // Electric: 65%, Regular: 75%
    const unloadingFactor = 0.07; // 7%
    
    return {
      packaging: { 
        co2: (total * packagingFactor).toFixed(1),
        notes: 'Sustainable packaging materials used' 
      },
      loading: { 
        co2: (total * loadingFactor).toFixed(1),
        notes: 'Efficient loading processes to maximize capacity' 
      },
      transit: { 
        co2: (total * transitFactor).toFixed(1),
        notes: `${isElectric ? 'Electric vehicle with renewable energy charging' : 'Optimized route planning and fuel efficiency'}` 
      },
      unloading: { 
        co2: (total * unloadingFactor).toFixed(1),
        notes: 'Automated unloading systems' 
      }
    };
  };

  const getRetailSubStages = () => {
    const total = retailData.co2Emissions;
    return {
      storage: { 
        co2: (total * 0.33).toFixed(1), // ~33% of retail emissions
        notes: 'Climate-controlled warehouse with solar power' 
      },
      display: { 
        co2: (total * 0.30).toFixed(1), // ~30% of retail emissions
        notes: 'LED lighting and energy-efficient displays' 
      },
      sales: { 
        co2: (total * 0.23).toFixed(1), // ~23% of retail emissions
        notes: 'Digital receipts and minimal paper usage' 
      },
      customerService: { 
        co2: (total * 0.14).toFixed(1), // ~14% of retail emissions
        notes: 'Online support reducing physical visits' 
      }
    };
  };

  const { createBatch, addTransport, addRetail, mintNft } = useApi();

  const handleManufacturingSubmit = async () => {
    setIsSubmitting(true);
    setErrors([]);
    
    try {
      await createBatch({
        batchId,
        actor: manufacturingData.actor,
        metrics: {
          co2Emissions: manufacturingData.co2Emissions,
          energyConsumption: manufacturingData.energyConsumption,
          materialsUsed: manufacturingData.materialsUsed.split(',').map(m => m.trim()),
          notes: manufacturingData.notes
        }
      });
      
      setCompletedSteps(prev => [...prev, 1]);
      setCurrentStep(2);
    } catch (error) {
      setErrors(['Failed to create manufacturing stage: ' + (error as Error).message]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTransportSubmit = async () => {
    setIsSubmitting(true);
    setErrors([]);
    
    try {
      await addTransport({
        batchId,
        actor: transportData.actor,
        transportDetails: {
          distanceKm: transportData.distanceKm,
          mode: transportData.mode
        },
        co2Emissions: transportData.co2Emissions
      });
      
      setCompletedSteps(prev => [...prev, 2]);
      setCurrentStep(3);
    } catch (error) {
      setErrors(['Failed to add transport stage: ' + (error as Error).message]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetailSubmit = async () => {
    setIsSubmitting(true);
    setErrors([]);
    
    try {
      await addRetail({
        batchId,
        actor: retailData.actor,
        retailDetails: {
          store: retailData.store
        },
        co2Emissions: retailData.co2Emissions
      });
      
      setCompletedSteps(prev => [...prev, 3]);
      setCurrentStep(4);
    } catch (error) {
      setErrors(['Failed to add retail stage: ' + (error as Error).message]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMintNft = async () => {
    setIsSubmitting(true);
    setErrors([]);
    
    try {
      const response = await mintNft(batchId);
      if (response.nftData) {
        setNftData(response.nftData);
      }
      setNftMinted(true);
      setCompletedSteps(prev => [...prev, 4]);
      
      // Auto-close after success with longer delay to show NFT data
      setTimeout(() => {
        onClose();
      }, 5000);
    } catch (error) {
      setErrors(['Failed to mint NFT certificate: ' + (error as Error).message]);
      setIsSubmitting(false);
    }
  };

  const totalEmissions = manufacturingData.co2Emissions + transportData.co2Emissions + retailData.co2Emissions;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Complete Supply Chain Demo
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              disabled={isSubmitting}
            >
              ✕
            </button>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center space-x-4 mb-4">
            {[
              { id: 1, name: 'Manufacturing', icon: Factory },
              { id: 2, name: 'Transport', icon: Truck },
              { id: 3, name: 'Retail', icon: Store },
              { id: 4, name: 'NFT Certificate', icon: Award }
            ].map(({ id, name, icon: Icon }) => (
              <div key={id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  completedSteps.includes(id) 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : currentStep === id
                    ? 'border-blue-500 text-blue-500 bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-300 dark:border-gray-600 text-gray-400'
                }`}>
                  {completedSteps.includes(id) ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  completedSteps.includes(id) || currentStep === id 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-400'
                }`}>
                  {name}
                </span>
                {id < 4 && <div className="w-8 h-0.5 bg-gray-300 dark:bg-gray-600 mx-4" />}
              </div>
            ))}
          </div>
          
          {/* Batch Info */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Batch ID:</span>
                <p className="font-mono font-medium">{batchId}</p>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Total CO₂:</span>
                <p className="font-medium">{totalEmissions.toFixed(1)} kg CO₂e</p>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Progress:</span>
                <p className="font-medium">{completedSteps.length}/4 stages</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {errors.length > 0 && (
            <div className="mb-4 p-4 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              {errors.map((error, index) => (
                <div key={index} className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
                  <span className="text-red-800 dark:text-red-200 text-sm">{error}</span>
                </div>
              ))}
            </div>
          )}

          {/* Manufacturing Stage */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <Factory className="h-6 w-6 text-blue-600" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Manufacturing Stage</h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Manufacturing Company
                    </label>
                    <input
                      type="text"
                      value={manufacturingData.actor}
                      onChange={(e) => setManufacturingData(prev => ({...prev, actor: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      CO₂ Emissions (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={manufacturingData.co2Emissions}
                      onChange={(e) => setManufacturingData(prev => ({...prev, co2Emissions: parseFloat(e.target.value) || 0}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Energy Consumption (kWh)
                    </label>
                    <input
                      type="number"
                      value={manufacturingData.energyConsumption}
                      onChange={(e) => setManufacturingData(prev => ({...prev, energyConsumption: parseInt(e.target.value) || 0}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Materials Used
                    </label>
                    <textarea
                      value={manufacturingData.materialsUsed}
                      onChange={(e) => setManufacturingData(prev => ({...prev, materialsUsed: e.target.value}))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Comma-separated materials..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Manufacturing Notes
                    </label>
                    <textarea
                      value={manufacturingData.notes}
                      onChange={(e) => setManufacturingData(prev => ({...prev, notes: e.target.value}))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
              
              {/* Manufacturing Sub-stages */}
              <div className="mt-6">
                <h5 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Manufacturing Sub-stages</h5>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-blue-900 dark:text-blue-200 mb-2">Raw Material Extraction</h6>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">{getManufacturingSubStages().rawMaterialExtraction.co2} kg CO₂e</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{getManufacturingSubStages().rawMaterialExtraction.notes}</p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-blue-900 dark:text-blue-200 mb-2">Processing</h6>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">{getManufacturingSubStages().processing.co2} kg CO₂e</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{getManufacturingSubStages().processing.notes}</p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-blue-900 dark:text-blue-200 mb-2">Assembly</h6>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">{getManufacturingSubStages().assembly.co2} kg CO₂e</p>
                    <p className="text-xs text-blue-600 dark:text-blue-400">{getManufacturingSubStages().assembly.notes}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end pt-4">
                <button
                  onClick={handleManufacturingSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Creating Manufacturing Stage...
                    </>
                  ) : (
                    <>
                      <Factory className="h-4 w-4 mr-2" />
                      Create Manufacturing Stage
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Transport Stage */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <Truck className="h-6 w-6 text-green-600" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Transport Stage</h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Transport Company
                    </label>
                    <input
                      type="text"
                      value={transportData.actor}
                      onChange={(e) => setTransportData(prev => ({...prev, actor: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Distance (km)
                    </label>
                    <input
                      type="number"
                      value={transportData.distanceKm}
                      onChange={(e) => setTransportData(prev => ({...prev, distanceKm: parseInt(e.target.value) || 0}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Transport Mode
                    </label>
                    <select
                      value={transportData.mode}
                      onChange={(e) => setTransportData(prev => ({...prev, mode: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="electric truck">Electric Truck</option>
                      <option value="truck">Diesel Truck</option>
                      <option value="train">Train</option>
                      <option value="ship">Ship</option>
                      <option value="plane">Plane</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      CO₂ Emissions (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={transportData.co2Emissions}
                      onChange={(e) => setTransportData(prev => ({...prev, co2Emissions: parseFloat(e.target.value) || 0}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Transport Notes
                    </label>
                    <textarea
                      value={transportData.notes}
                      onChange={(e) => setTransportData(prev => ({...prev, notes: e.target.value}))}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
              
              {/* Transport Sub-stages */}
              <div className="mt-6">
                <h5 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Transport Sub-stages</h5>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-green-900 dark:text-green-200 mb-2">Packaging</h6>
                    <p className="text-sm text-green-700 dark:text-green-300 mb-2">{getTransportSubStages().packaging.co2} kg CO₂e</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{getTransportSubStages().packaging.notes}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-green-900 dark:text-green-200 mb-2">Loading</h6>
                    <p className="text-sm text-green-700 dark:text-green-300 mb-2">{getTransportSubStages().loading.co2} kg CO₂e</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{getTransportSubStages().loading.notes}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-green-900 dark:text-green-200 mb-2">Transit</h6>
                    <p className="text-sm text-green-700 dark:text-green-300 mb-2">{getTransportSubStages().transit.co2} kg CO₂e</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{getTransportSubStages().transit.notes}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-green-900 dark:text-green-200 mb-2">Unloading</h6>
                    <p className="text-sm text-green-700 dark:text-green-300 mb-2">{getTransportSubStages().unloading.co2} kg CO₂e</p>
                    <p className="text-xs text-green-600 dark:text-green-400">{getTransportSubStages().unloading.notes}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end pt-4">
                <button
                  onClick={handleTransportSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Adding Transport Stage...
                    </>
                  ) : (
                    <>
                      <Truck className="h-4 w-4 mr-2" />
                      Add Transport Stage
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Retail Stage */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <Store className="h-6 w-6 text-purple-600" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Retail Stage</h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Retail Company
                    </label>
                    <input
                      type="text"
                      value={retailData.actor}
                      onChange={(e) => setRetailData(prev => ({...prev, actor: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Store Location
                    </label>
                    <input
                      type="text"
                      value={retailData.store}
                      onChange={(e) => setRetailData(prev => ({...prev, store: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      CO₂ Emissions (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={retailData.co2Emissions}
                      onChange={(e) => setRetailData(prev => ({...prev, co2Emissions: parseFloat(e.target.value) || 0}))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Retail Notes
                    </label>
                    <textarea
                      value={retailData.notes}
                      onChange={(e) => setRetailData(prev => ({...prev, notes: e.target.value}))}
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
              
              {/* Retail Sub-stages */}
              <div className="mt-6">
                <h5 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Retail Sub-stages</h5>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-purple-900 dark:text-purple-200 mb-2">Storage</h6>
                    <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">{getRetailSubStages().storage.co2} kg CO₂e</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">{getRetailSubStages().storage.notes}</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-purple-900 dark:text-purple-200 mb-2">Display</h6>
                    <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">{getRetailSubStages().display.co2} kg CO₂e</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">{getRetailSubStages().display.notes}</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-purple-900 dark:text-purple-200 mb-2">Sales</h6>
                    <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">{getRetailSubStages().sales.co2} kg CO₂e</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">{getRetailSubStages().sales.notes}</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <h6 className="font-medium text-purple-900 dark:text-purple-200 mb-2">Customer Service</h6>
                    <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">{getRetailSubStages().customerService.co2} kg CO₂e</p>
                    <p className="text-xs text-purple-600 dark:text-purple-400">{getRetailSubStages().customerService.notes}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end pt-4">
                <button
                  onClick={handleRetailSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors disabled:opacity-50 flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Adding Retail Stage...
                    </>
                  ) : (
                    <>
                      <Store className="h-4 w-4 mr-2" />
                      Complete Retail Stage
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* NFT Minting Stage */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <Award className="h-6 w-6 text-yellow-600" />
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">NFT Certificate Generation</h4>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto">
                    <Award className="h-10 w-10 text-white" />
                  </div>
                  
                  <h5 className="text-xl font-bold text-gray-900 dark:text-white">
                    Supply Chain Complete!
                  </h5>
                  
                  <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                    Your batch has successfully completed all supply chain stages. Generate an NFT certificate to create a permanent, verifiable record on the Hedera blockchain.
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 text-center text-sm max-w-md mx-auto">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-3">
                      <Factory className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                      <p className="font-medium text-gray-900 dark:text-white">{manufacturingData.co2Emissions} kg</p>
                      <p className="text-gray-500 dark:text-gray-400">Manufacturing</p>
                      <div className="text-xs text-gray-400 mt-1 space-y-0.5">
                        <div>Raw: {getManufacturingSubStages().rawMaterialExtraction.co2} kg</div>
                        <div>Process: {getManufacturingSubStages().processing.co2} kg</div>
                        <div>Assembly: {getManufacturingSubStages().assembly.co2} kg</div>
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-3">
                      <Truck className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <p className="font-medium text-gray-900 dark:text-white">{transportData.co2Emissions} kg</p>
                      <p className="text-gray-500 dark:text-gray-400">Transport</p>
                      <div className="text-xs text-gray-400 mt-1 space-y-0.5">
                        <div>Pack: {getTransportSubStages().packaging.co2} kg</div>
                        <div>Transit: {getTransportSubStages().transit.co2} kg</div>
                        <div>Load/Unload: {(parseFloat(getTransportSubStages().loading.co2) + parseFloat(getTransportSubStages().unloading.co2)).toFixed(1)} kg</div>
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-3">
                      <Store className="h-6 w-6 text-purple-600 mx-auto mb-1" />
                      <p className="font-medium text-gray-900 dark:text-white">{retailData.co2Emissions} kg</p>
                      <p className="text-gray-500 dark:text-gray-400">Retail</p>
                      <div className="text-xs text-gray-400 mt-1 space-y-0.5">
                        <div>Storage: {getRetailSubStages().storage.co2} kg</div>
                        <div>Display: {getRetailSubStages().display.co2} kg</div>
                        <div>Service: {(parseFloat(getRetailSubStages().sales.co2) + parseFloat(getRetailSubStages().customerService.co2)).toFixed(1)} kg</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 max-w-sm mx-auto">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalEmissions.toFixed(1)} kg CO₂e</p>
                    <p className="text-gray-500 dark:text-gray-400">Total Carbon Footprint</p>
                  </div>
                  
                  {nftMinted ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-center space-x-2 text-green-600">
                        <CheckCircle className="h-6 w-6" />
                        <span className="font-medium">NFT Certificate Generated!</span>
                      </div>
                      
                      {nftData && (
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4 max-w-lg mx-auto">
                          <h6 className="text-lg font-semibold text-gray-900 dark:text-white text-center mb-4">
                            🏆 Blockchain Certificate Details
                          </h6>
                          
                          <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-gray-600 dark:text-gray-400">NFT Token ID:</span>
                              <span className="font-mono text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                                {nftData.tokenId || 'N/A'}
                              </span>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-gray-600 dark:text-gray-400">Serial Number:</span>
                              <span className="font-mono text-gray-900 dark:text-white">
                                #{nftData.serialNumber || 'N/A'}
                              </span>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <span className="font-medium text-gray-600 dark:text-gray-400">Transaction ID:</span>
                              <span className="font-mono text-xs text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded max-w-32 truncate">
                                {nftData.transactionId || 'N/A'}
                              </span>
                            </div>
                            
                            {nftData.gatewayUrl && (
                              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                                <a
                                  href={nftData.gatewayUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block w-full text-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg transition-all text-sm font-medium"
                                >
                                  🔗 View Certificate on IPFS
                                </a>
                              </div>
                            )}
                            
                            {nftData.ipfsUri && (
                              <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                                IPFS: <span className="font-mono">{nftData.ipfsUri.substring(0, 30)}...</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Closing demo in 5 seconds...
                      </p>
                    </div>
                  ) : (
                    <button
                      onClick={handleMintNft}
                      disabled={isSubmitting}
                      className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-medium rounded-lg transition-all disabled:opacity-50 flex items-center mx-auto"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin mr-2" />
                          Minting NFT Certificate...
                        </>
                      ) : (
                        <>
                          <Award className="h-5 w-5 mr-2" />
                          Generate NFT Certificate
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
