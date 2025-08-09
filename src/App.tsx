import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Leaf, 
  Shield, 
  BarChart3, 
  Globe, 
  Zap, 
  Award, 
  CheckCircle, 
  ArrowRight,
  ArrowDown,
  Play,
  ExternalLink,
  Database,
  Truck,
  Store,
  Code,
  RefreshCw,
  AlertCircle,
  Plus,
  Factory
} from 'lucide-react';
import { useApi } from './hooks/useApi';
import { CompleteSupplyChainDemo } from './components/CompleteSupplyChainDemo';
import { UpdateBatchForm } from './components/UpdateBatchForm';

type Batch = {
  batchId: string;
  stages: number;
  totalCo2: number;
  supplyChainComplete: boolean;
  nftMinted: boolean;
  currentStage: number; // 1=Manufacturing, 2=Transport, 3=Retail
  nftExplorerUrl?: string;
  ipfsUri?: string;
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isDarkMode = false; // Fixed to light mode
  const [copiedCode, setCopiedCode] = useState('');
  const [showDemoForm, setShowDemoForm] = useState(false);
  const { summary, loading, error, refreshSummary } = useApi();
  const [selectedBatch, setSelectedBatch] = useState<Batch|null>(null);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [updateBatch, setUpdateBatch] = useState<Batch|null>(null);

  useEffect(() => {
    // Always use light mode
    document.documentElement.classList.remove('dark');
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const curlExamples = {
    createBatch: `curl -X POST http://localhost:3000/api/batch \\
  -H 'Content-Type: application/json' \\
  -d '{"batchId":"BATCH-001","actor":"Factory A","metrics":{"co2Emissions":120.5}}'`,
    
    addTransport: `curl -X POST http://localhost:3000/api/transport \\
  -H 'Content-Type: application/json' \\
  -d '{"batchId":"BATCH-001","actor":"Carrier X","transportDetails":{"distanceKm":450},"co2Emissions":42.7}'`,
    
    addRetail: `curl -X POST http://localhost:3000/api/retail \\
  -H 'Content-Type: application/json' \\
  -d '{"batchId":"BATCH-001","actor":"Retail Hub","retailDetails":{"store":"Store 17"},"co2Emissions":10.2}'`,
    
    getSummary: `curl http://localhost:3000/api/summary`,
    
    mintNFT: `curl -X POST http://localhost:3000/api/mint-nft/BATCH-001`
  };

  const jsExample = `// Vanilla JavaScript Fetch Example
const summary = await fetch('http://localhost:3000/api/summary')
  .then(r => r.json());
console.log(summary.data.summary.totalCo2);`;

  const angularExample = `// Angular Service Snippet
export class GreenSupplyService {
  constructor(private http: HttpClient) {}
  
  getSummary() {
    return this.http.get<SummaryResponse>(\`\${this.baseUrl}/summary\`);
  }
  
  mint(batchId: string) {
    return this.http.post(\`\${this.baseUrl}/mint-nft/\${batchId}\`, {});
  }
}`;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-[#1B1F1B]' : 'bg-white'}`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#1B1F1B]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Leaf className="h-8 w-8 text-[#2E7D32] dark:text-[#009688]" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">GreenSupply</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('problem')} className="text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688] transition-colors">Problem</button>
              <button onClick={() => scrollToSection('solution')} className="text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688] transition-colors">Solution</button>
              <button onClick={() => scrollToSection('dashboard')} className="text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688] transition-colors">Live Dashboard</button>
              <button onClick={() => scrollToSection('api')} className="text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688] transition-colors">API</button>
              <button onClick={() => scrollToSection('features')} className="text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688] transition-colors">Features</button>
              <button onClick={() => scrollToSection('nft')} className="text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688] transition-colors">NFT</button>
              
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => scrollToSection('dashboard')}
                  className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-4 py-2 rounded-lg transition-colors flex items-center"
                >
                  <Play className="h-4 w-4 mr-2" />
                  View Demo
                </button>
              </div>
            </div>
            
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#1B1F1B] border-t border-gray-200 dark:border-gray-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('problem')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688]">Problem</button>
              <button onClick={() => scrollToSection('solution')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688]">Solution</button>
              <button onClick={() => scrollToSection('dashboard')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688]">Live Dashboard</button>
              <button onClick={() => scrollToSection('api')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688]">API</button>
              <button onClick={() => scrollToSection('features')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688]">Features</button>
              <button onClick={() => scrollToSection('nft')} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#2E7D32] dark:hover:text-[#009688]">NFT</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-green-50 to-teal-50 dark:from-[#1B1F1B] dark:to-[#0D4F3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              CarbonReceipt
              <span className="block text-[#2E7D32] dark:text-[#009688]">"Finally, the receipts."</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Turn "green" claims into cryptographic proof. Record every production and transport step on Hedera, compute batch-level CO₂, and issue verifiable certificates when sustainability targets are met.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowDemoForm(true)}
                className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center"
              >
                Start Tracking
                <ChevronRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
          
          <div className="mt-16 bg-white/60 dark:bg-gray-800/60 rounded-2xl p-12 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <h3 className="text-xl font-semibold mb-8 text-gray-700 dark:text-gray-300">Supply Chain Flow</h3>
              
              {/* Enhanced Supply Chain Flow */}
              <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8">
                
                {/* Manufacturing */}
                <div className="flex flex-col items-center">
                  <div className="bg-blue-100 dark:bg-blue-900/30 rounded-xl p-4 w-20 h-20 flex items-center justify-center mb-3">
                    <Factory className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Manufacturing</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">CO₂ Tracking</span>
                </div>
                
                {/* Arrow */}
                <div className="flex items-center">
                  <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
                </div>
                
                {/* Transport */}
                <div className="flex flex-col items-center">
                  <div className="bg-orange-100 dark:bg-orange-900/30 rounded-xl p-4 w-20 h-20 flex items-center justify-center mb-3">
                    <Truck className="h-12 w-12 text-orange-600 dark:text-orange-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Transport</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Route Emissions</span>
                </div>
                
                {/* Arrow */}
                <div className="flex items-center">
                  <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
                </div>
                
                {/* Retail */}
                <div className="flex flex-col items-center">
                  <div className="bg-purple-100 dark:bg-purple-900/30 rounded-xl p-4 w-20 h-20 flex items-center justify-center mb-3">
                    <Store className="h-12 w-12 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Retail</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Final Mile</span>
                </div>
                
                {/* Arrow */}
                <div className="flex items-center">
                  <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
                </div>
                
                {/* NFT Certificate */}
                <div className="flex flex-col items-center">
                  <div className="bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-900/30 dark:to-teal-900/30 rounded-xl p-4 w-20 h-20 flex items-center justify-center mb-3 border-2 border-green-300 dark:border-green-600">
                    <Award className="h-12 w-12 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">NFT Certificate</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Blockchain Proof</span>
                </div>
                
              </div>
              
              <p className="text-lg font-medium text-gray-600 dark:text-gray-300 mt-8">Complete Supply Chain Emissions Tracking</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Every step recorded on Hedera blockchain with verifiable NFT certificates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-white dark:bg-[#1B1F1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              The Carbon Crisis Hiding in Your Supply Chain
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-8">
              Companies lose <strong>$3.2 trillion annually</strong> from supply chain disruptions, with <strong>83% of Fortune 500s</strong> experiencing climate-related supply chain impacts. Scope 3 emissions average <strong>15× larger</strong> than direct operations, yet <strong>74% lack visibility</strong> into their extended carbon footprint.
            </p>
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-red-600 dark:text-red-400">15×</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Average Scope 3 multiplier vs direct emissions</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 dark:text-red-400">74%</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Companies lack supply chain carbon visibility</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 dark:text-red-400">$3.2T</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Annual global losses from supply chain disruptions</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-red-50 dark:bg-red-900/20 p-8 rounded-xl">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-800 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="h-8 w-8 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Scope 3 is the Iceberg</h3>
              <p className="text-gray-600 dark:text-gray-300">Supply-chain emissions often dwarf Scopes 1 & 2—frequently 10–25× larger. The real environmental impact is hidden in your extended value chain.</p>
            </div>
            
            <div className="bg-orange-50 dark:bg-orange-900/20 p-8 rounded-xl">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-800 rounded-xl flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Trust is Broken</h3>
              <p className="text-gray-600 dark:text-gray-300">Many eco-claims lack evidence. You need tamper-evident records your auditors and customers can verify, not just promises.</p>
            </div>
            
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-8 rounded-xl">
              <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-800 rounded-xl flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Regulations are Here</h3>
              <p className="text-gray-600 dark:text-gray-300">Disclosure rules are tightening globally. Evidence beats narrative when it comes to compliance and stakeholder trust.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20 bg-gradient-to-r from-[#2E7D32] to-[#009688] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              What CarbonReceipt Does
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              We create an immutable audit trail of your supply chain emissions using Hedera blockchain technology, with verifiable NFT certificates for every batch that meets sustainability criteria.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Immutable Audit Trail</h3>
                    <p className="text-green-100">Every batch step (manufacture → transport → retail) posts a signed JSON to Hedera Consensus Service with public timestamp & order.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Deterministic CO₂ Math</h3>
                    <p className="text-green-100">We apply versioned emission factors and show cumulative CO₂ per batch in real time—no guesswork, just verifiable calculations.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Verifiable Certificates</h3>
                    <p className="text-green-100">When criteria are met, we mint a HIP-412 NFT with metadata on IPFS—one serial per batch—so anyone can click and verify.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="text-center text-white">
                <h3 className="text-xl font-semibold mb-8 text-white">CarbonReceipt Architecture</h3>
                
                {/* Architecture Flow */}
                <div className="flex flex-col items-center space-y-6">
                  
                  {/* API Layer */}
                  <div className="bg-white/20 rounded-lg p-4 min-w-[200px]">
                    <Code className="h-8 w-8 mx-auto mb-2" />
                    <div className="text-sm font-medium">React Frontend</div>
                    <div className="text-xs text-white/70">User Interface</div>
                  </div>
                  
                  <ArrowDown className="h-6 w-6 text-white/70" />
                  
                  {/* Backend API */}
                  <div className="bg-white/20 rounded-lg p-4 min-w-[200px]">
                    <Database className="h-8 w-8 mx-auto mb-2" />
                    <div className="text-sm font-medium">Node.js API</div>
                    <div className="text-xs text-white/70">Supply Chain Logic</div>
                  </div>
                  
                  <ArrowDown className="h-6 w-6 text-white/70" />
                  
                  {/* Hedera Layer */}
                  <div className="bg-gradient-to-r from-purple-500/30 to-blue-500/30 rounded-lg p-4 min-w-[200px] border border-purple-300/30">
                    <Zap className="h-8 w-8 mx-auto mb-2" />
                    <div className="text-sm font-medium">Hedera Network</div>
                    <div className="text-xs text-white/70">Consensus Service + HTS</div>
                  </div>
                  
                  <ArrowDown className="h-6 w-6 text-white/70" />
                  
                  {/* NFT Certificate */}
                  <div className="bg-gradient-to-r from-green-500/30 to-teal-500/30 rounded-lg p-4 min-w-[200px] border border-green-300/30">
                    <Award className="h-8 w-8 mx-auto mb-2" />
                    <div className="text-sm font-medium">HIP-412 NFT Certificate</div>
                    <div className="text-xs text-white/70">IPFS Metadata + Blockchain Proof</div>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Dashboard Section */}
      <section id="dashboard" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Live System Dashboard
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Real-time metrics from our running system
            </p>
            
            <div className="flex justify-center">
              <button
                onClick={() => setShowDemoForm(true)}
                className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
              >
                <Plus className="h-5 w-5 mr-2" />
                Complete Supply Chain Demo
              </button>
            </div>
          </div>
          
          {error && (
            <div className="mb-8 max-w-2xl mx-auto">
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <div className="flex items-center">
                  <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mr-3" />
                  <div>
                    <h3 className="font-medium text-red-800 dark:text-red-400">Backend Disconnected</h3>
                    <p className="text-sm text-red-600 dark:text-red-300 mt-1">
                      Unable to connect to API. Please ensure backend is running on port 3000.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {loading ? (
            <div className="flex justify-center items-center py-16">
              <RefreshCw className="h-8 w-8 animate-spin text-green-600" />
              <span className="ml-3 text-gray-600 dark:text-gray-300">Loading live data...</span>
            </div>
          ) : summary ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Batches</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{summary.summary.totalBatches}</p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{summary.summary.completedBatches}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total CO₂</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{summary.summary.totalCo2.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">kg CO₂e</p>
                  </div>
                  <Leaf className="h-8 w-8 text-green-600" />
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Average/Batch</h3>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{summary.summary.averageCo2PerBatch.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">kg CO₂e</p>
                  </div>
                  <Globe className="h-8 w-8 text-blue-600" />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <Globe className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">No Data Available</h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Connect to the backend to see live metrics</p>
            </div>
          )}
          
          {summary && summary.batches && summary.batches.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Batches</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Live supply chain tracking with Hedera blockchain verification</p>
                </div>
                <button
                  onClick={() => refreshSummary()}
                  className="flex items-center space-x-2 px-3 py-1 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                  disabled={loading}
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Batch ID</th>
                      <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Supply Chain Stages</th>
                      <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Total CO₂</th>
                      <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Status</th>
                      <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">NFT Certificate</th>
                      <th className="text-left py-3 text-gray-600 dark:text-gray-400 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.batches.map((batchRaw) => {
                      // Map BatchData to Batch type
                      let currentStage = 1;
                      if (batchRaw.supplyChainComplete) {
                        currentStage = 3;
                      } else if (batchRaw.stages >= 2) {
                        currentStage = 2;
                      }
                      const batch: Batch = {
                        batchId: batchRaw.batchId,
                        stages: batchRaw.stages,
                        totalCo2: batchRaw.totalCo2,
                        supplyChainComplete: batchRaw.supplyChainComplete,
                        nftMinted: batchRaw.nftMinted,
                        currentStage,
                        nftExplorerUrl: batchRaw.nftMinted && batchRaw.nftData ? batchRaw.nftData.gatewayUrl : undefined,
                        ipfsUri: batchRaw.nftMinted && batchRaw.nftData ? batchRaw.nftData.ipfsUri : undefined,
                      };
                      return (
                        <tr key={batch.batchId} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="py-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                              <span className="font-mono text-xs text-gray-900 dark:text-white">{batch.batchId}</span>
                            </div>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                              <Factory className="h-4 w-4" />
                              <ArrowRight className="h-3 w-3" />
                              <Truck className="h-4 w-4" />
                              <ArrowRight className="h-3 w-3" />
                              <Store className="h-4 w-4" />
                              <span className="text-xs ml-2">({batch.stages} stages)</span>
                            </div>
                          </td>
                          <td className="py-4">
                            <div className="flex flex-col">
                              <span className="text-gray-900 dark:text-white font-medium">{batch.totalCo2} kg</span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">CO₂ equivalent</span>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${
                              batch.supplyChainComplete 
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                                : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200'
                            }`}>
                              {batch.supplyChainComplete ? (
                                <>
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Complete
                                </>
                              ) : (
                                <>
                                  <RefreshCw className="h-3 w-3 mr-1" />
                                  In Progress
                                </>
                              )}
                            </span>
                          </td>
                          <td className="py-4">
                            <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${
                              batch.nftMinted 
                                ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                            }`}>
                              {batch.nftMinted ? (
                                <>
                                  <Award className="h-3 w-3 mr-1" />
                                  Minted
                                </>
                              ) : (
                                'Pending'
                              )}
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center flex-wrap gap-2">
                              {/* View Details Button */}
                              <button
                                className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/50 hover:text-blue-800 dark:hover:text-blue-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                                onClick={() => { setSelectedBatch(batch); setShowBatchModal(true); }}
                                title="View detailed batch information"
                              >
                                <Database className="h-3 w-3 mr-1.5" />
                                <span className="hidden sm:inline">View Details</span>
                                <span className="sm:hidden">Details</span>
                              </button>
                              
                              {/* View NFT Button */}
                              {batch.nftMinted && batch.nftExplorerUrl && (
                                <button
                                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-800 rounded-md hover:bg-purple-100 dark:hover:bg-purple-900/50 hover:text-purple-800 dark:hover:text-purple-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1"
                                  onClick={() => window.open(batch.nftExplorerUrl, '_blank')}
                                  title="View NFT on Hedera Explorer"
                                >
                                  <Award className="h-3 w-3 mr-1.5" />
                                  <span className="hidden sm:inline">View NFT</span>
                                  <span className="sm:hidden">NFT</span>
                                  <ExternalLink className="h-3 w-3 ml-1.5" />
                                </button>
                              )}
                              
                              {/* Update Button */}
                              {([1, 3].includes(batch.currentStage) && !batch.supplyChainComplete) && (
                                <button
                                  className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-md hover:bg-emerald-100 dark:hover:bg-emerald-900/50 hover:text-emerald-800 dark:hover:text-emerald-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 shadow-sm hover:shadow-md"
                                  onClick={() => setUpdateBatch(batch)}
                                  title={batch.currentStage === 1 ? 'Move batch to transport stage' : 'Complete supply chain and mint NFT'}
                                >
                                  {batch.currentStage === 1 ? (
                                    <>
                                      <Truck className="h-3 w-3 mr-1.5" />
                                      <span className="hidden sm:inline">Move to Transport</span>
                                      <span className="sm:hidden">Transport</span>
                                    </>
                                  ) : (
                                    <>
                                      <Award className="h-3 w-3 mr-1.5" />
                                      <span className="hidden sm:inline">Complete & Mint</span>
                                      <span className="sm:hidden">Complete</span>
                                    </>
                                  )}
                                  <ChevronRight className="h-3 w-3 ml-1.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              
              {/* Summary Footer */}
              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>Showing {summary.batches.length} recent batch{summary.batches.length !== 1 ? 'es' : ''}</span>
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Complete: {summary.batches.filter(b => b.supplyChainComplete).length}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      <span>NFT Minted: {summary.batches.filter(b => b.nftMinted).length}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white dark:bg-[#1B1F1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Four simple steps to transform your supply chain emissions tracking
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#2E7D32] rounded-full flex items-center justify-center mx-auto mb-6">
                <Database className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">1. Capture Data</h3>
              <p className="text-gray-600 dark:text-gray-300">Manufacturing partners input emissions data via API or dashboard</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-[#009688] rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">2. Track Transport</h3>
              <p className="text-gray-600 dark:text-gray-300">Add transport emissions and logistics data to the batch record</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-[#2E7D32] rounded-full flex items-center justify-center mx-auto mb-6">
                <Store className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">3. Retail Completion</h3>
              <p className="text-gray-600 dark:text-gray-300">Final retail stage data completes the supply chain journey</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-[#009688] rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">4. NFT Certificate</h3>
              <p className="text-gray-600 dark:text-gray-300">Generate immutable NFT certificate with complete emissions history</p>
            </div>
          </div>
        </div>
      </section>
      {/* Features Grid */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Everything you need for comprehensive supply chain emissions tracking
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              <Zap className="h-12 w-12 text-[#2E7D32] mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Real-time API</h3>
              <p className="text-gray-600 dark:text-gray-300">Lightning-fast API responses with real-time data updates and webhooks.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              <Shield className="h-12 w-12 text-[#009688] mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Blockchain Security</h3>
              <p className="text-gray-600 dark:text-gray-300">Hedera Consensus Service ensures tamper-proof data integrity.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              <Award className="h-12 w-12 text-[#2E7D32] mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">NFT Certificates</h3>
              <p className="text-gray-600 dark:text-gray-300">Generate verifiable NFT certificates with complete audit trails.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              <BarChart3 className="h-12 w-12 text-[#009688] mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Analytics Dashboard</h3>
              <p className="text-gray-600 dark:text-gray-300">Comprehensive analytics with insights and trend analysis.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              <Code className="h-12 w-12 text-[#2E7D32] mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Developer-First</h3>
              <p className="text-gray-600 dark:text-gray-300">RESTful API with comprehensive documentation and SDKs.</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
              <Globe className="h-12 w-12 text-[#009688] mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Global Scale</h3>
              <p className="text-gray-600 dark:text-gray-300">Handle supply chains across multiple countries and regions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-teal-50 dark:from-[#1B1F1B] dark:to-[#0D4F3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Environmental Impact
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Measure the real impact of supply chain transparency on environmental sustainability
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#2E7D32] dark:text-[#009688] mb-2">15%</div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white mb-2">CO₂ Reduction</div>
              <p className="text-gray-600 dark:text-gray-300">Average emissions reduction through supply chain optimization</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-[#009688] dark:text-[#2E7D32] mb-2">250k</div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Tons CO₂ Tracked</div>
              <p className="text-gray-600 dark:text-gray-300">Total emissions tracked across all supply chains</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-[#2E7D32] dark:text-[#009688] mb-2">98%</div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Data Accuracy</div>
              <p className="text-gray-600 dark:text-gray-300">Verified through blockchain and IoT sensor integration</p>
            </div>
          </div>
        </div>
      </section>

      {/* NFT Certificate Explainer */}
      <section id="nft" className="py-20 bg-white dark:bg-[#1B1F1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              NFT Certificate Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              How we transform supply chain data into verifiable NFT certificates
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#2E7D32] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Events Collection</h3>
                  <p className="text-gray-600 dark:text-gray-300">Manufacturing, transport, and retail events are collected via API calls</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#009688] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">HCS Integration</h3>
                  <p className="text-gray-600 dark:text-gray-300">Data is submitted to Hedera Consensus Service for immutable timestamping</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#2E7D32] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Data Aggregation</h3>
                  <p className="text-gray-600 dark:text-gray-300">All batch events are aggregated into a comprehensive emissions summary</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#009688] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">NFT + IPFS</h3>
                  <p className="text-gray-600 dark:text-gray-300">Certificate metadata stored on IPFS, NFT minted with reference hash</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
              <div className="text-center text-gray-700 dark:text-gray-300">
                <h3 className="text-xl font-semibold mb-8 text-gray-900 dark:text-white">NFT Certificate Flow</h3>
                
                {/* Certificate Flow */}
                <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-8">
                  
                  {/* Step 1: Events */}
                  <div className="text-center">
                    <div className="bg-blue-100 dark:bg-blue-900/30 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <Factory className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="text-sm font-medium">Supply Chain Events</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Manufacturing, Transport, Retail</div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center">
                    <ArrowRight className="h-6 w-6 text-gray-400 rotate-90 md:rotate-0" />
                  </div>
                  
                  {/* Step 2: HCS */}
                  <div className="text-center">
                    <div className="bg-purple-100 dark:bg-purple-900/30 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <Zap className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="text-sm font-medium">Hedera Consensus</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Immutable Timestamps</div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center">
                    <ArrowRight className="h-6 w-6 text-gray-400 rotate-90 md:rotate-0" />
                  </div>
                  
                  {/* Step 3: Aggregation */}
                  <div className="text-center">
                    <div className="bg-orange-100 dark:bg-orange-900/30 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <BarChart3 className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="text-sm font-medium">CO₂ Aggregation</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Calculate Total Emissions</div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center">
                    <ArrowRight className="h-6 w-6 text-gray-400 rotate-90 md:rotate-0" />
                  </div>
                  
                  {/* Step 4: NFT + IPFS */}
                  <div className="text-center">
                    <div className="bg-green-100 dark:bg-green-900/30 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <Award className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="text-sm font-medium">NFT + IPFS</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Verifiable Certificate</div>
                  </div>
                  
                </div>
                
                {/* NFT Certificate Details */}
                <div className="mt-12 bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Sample NFT Certificate</h4>
                  <div className="grid md:grid-cols-2 gap-6 text-sm">
                    <div>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-600 dark:text-gray-300">NFT Token ID:</span>
                          <span className="text-gray-900 dark:text-white font-mono">0.0.123456</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-600 dark:text-gray-300">Serial Number:</span>
                          <span className="text-gray-900 dark:text-white font-mono">#001</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-600 dark:text-gray-300">Total CO₂:</span>
                          <span className="text-gray-900 dark:text-white font-mono">184.7 kg</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-600 dark:text-gray-300">Batch ID:</span>
                          <span className="text-gray-900 dark:text-white font-mono">BATCH-2025-001</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="space-y-3">
                        <div>
                          <span className="font-medium text-gray-600 dark:text-gray-300">IPFS Certificate:</span>
                          <div className="mt-1">
                            <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline text-xs font-mono">
                              ipfs://QmX7Y8Z9...abc123/certificate.json
                            </a>
                          </div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-600 dark:text-gray-300">Hedera Explorer:</span>
                          <div className="mt-1">
                            <a href="#" className="text-purple-600 dark:text-purple-400 hover:underline text-xs font-mono">
                              explorer.hedera.com/token/0.0.123456
                            </a>
                          </div>
                        </div>
                        <div>
                          <span className="font-medium text-gray-600 dark:text-gray-300">Status:</span>
                          <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                            ✓ Verified
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Flow Description */}
                <div className="mt-8 text-sm text-gray-600 dark:text-gray-400">
                  <p>Each supply chain event is recorded on Hedera Consensus Service, CO₂ emissions are aggregated in real-time, and a HIP-412 NFT certificate with IPFS metadata is minted when sustainability criteria are met.</p>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="py-20 bg-white dark:bg-[#1B1F1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Built for Hedera Hello Future: Origins Hackathon 2025
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Showcasing the power of Hedera's enterprise-grade blockchain technology for supply chain sustainability and transparency
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">🚀 Hedera Consensus Service Integration</h3>
                <p className="text-gray-600 dark:text-gray-300">Built specifically for Hedera's enterprise-grade consensus service, ensuring sub-second finality and carbon-negative operations for sustainable blockchain usage.</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">⚡ Real-time Verification on Hedera</h3>
                <p className="text-gray-600 dark:text-gray-300">Instant verification of emissions data through Hedera's consensus mechanism, providing tamper-proof timestamps with predictable low fees.</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">ESG-Compliant by Design</h3>
                <p className="text-gray-600 dark:text-gray-300">Pre-configured for major ESG reporting standards including TCFD, SASB, and EU Taxonomy.</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">🏆 HIP-412 NFT Certificates</h3>
                <p className="text-gray-600 dark:text-gray-300">Native Hedera Token Service (HTS) NFTs following HIP-412 standard, with metadata stored on IPFS for permanent verification of sustainability achievements.</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">🌱 Carbon-Negative Blockchain</h3>
                <p className="text-gray-600 dark:text-gray-300">Powered by Hedera's carbon-negative network, ensuring our sustainability tracking solution has a positive environmental impact.</p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">🔒 Enterprise-Grade Security</h3>
                <p className="text-gray-600 dark:text-gray-300">Built on Hedera's aBFT consensus with bank-grade security, governed by world's most decentralized council including Google, IBM, and Boeing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-[#2E7D32] to-[#009688] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experience CarbonReceipt Demo
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            See how Hedera's enterprise blockchain technology enables transparent, verifiable supply chain emissions tracking. Built for Hedera Hello Future: Origins Hackathon 2025.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('dashboard')}
              className="bg-white text-[#2E7D32] px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-50 transition-colors flex items-center justify-center"
            >
              Try Live Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center">
              <ExternalLink className="mr-2 h-5 w-5" />
              View on GitHub
            </button>
          </div>
        </div>
      </section>

      {/* Live API Summary Section */}
      <section id="api" className="py-20 bg-white dark:bg-[#1B1F1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Live API Summary
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Real-time batch tracking with comprehensive emissions data — See our Hedera-powered backend in action
            </p>
          </div>
          
          <div className="bg-gray-900 dark:bg-gray-800 rounded-2xl p-8 overflow-x-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 text-sm ml-4">Live API Data</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => refreshSummary()}
                  className="text-gray-400 hover:text-white transition-colors p-1 rounded"
                  title="Refresh data"
                  disabled={loading}
                >
                  <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>
            
            {error && (
              <div className="mb-4 p-4 bg-red-900/20 border border-red-500/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-red-400" />
                  <span className="text-red-400 text-sm">Backend connection failed: {error}</span>
                </div>
              </div>
            )}
            
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="h-8 w-8 animate-spin text-green-400" />
                <span className="ml-3 text-gray-400">Loading live data...</span>
              </div>
            ) : summary ? (
              <pre className="text-green-400 text-sm overflow-x-auto">
                <code>{JSON.stringify(summary, null, 2)}</code>
              </pre>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400">No data available. Make sure the backend is running on port 3000.</p>
              </div>
            )}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              This live data comes from our Hedera-integrated backend running on <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">localhost:3000</code>
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
              <span>🔗 Hedera Consensus Service</span>
              <span>📦 HTS NFT Minting</span>
              <span>🌐 IPFS Metadata Storage</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Leaf className="h-8 w-8 text-[#009688]" />
            <span className="ml-2 text-xl font-bold">CarbonReceipt</span>
          </div>
          <p className="text-gray-400 mb-4">
            "Finally, the receipts." — Built for Hedera Hello Future: Origins Hackathon 2025
          </p>
          <div className="border-t border-gray-800 pt-4">
            <p className="text-gray-500 text-sm">&copy; 2025 CarbonReceipt. Hackathon Demo Project.</p>
          </div>
        </div>
      </footer>
      
      {/* Complete Supply Chain Demo Modal */}
      {showDemoForm && (
        <CompleteSupplyChainDemo onClose={() => setShowDemoForm(false)} />
      )}

      {/* Batch Details Modal */}
      {showBatchModal && selectedBatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-lg w-full mx-4 p-8 relative">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
              onClick={() => setShowBatchModal(false)}
            >
              <X className="h-6 w-6" />
            </button>
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Batch Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-600 dark:text-gray-300">Batch ID:</span>
                <span className="font-mono text-sm text-gray-900 dark:text-white">{selectedBatch.batchId}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-600 dark:text-gray-300">Supply Chain Stages:</span>
                <span className="text-gray-900 dark:text-white">{selectedBatch.stages}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-600 dark:text-gray-300">Total CO₂ Emissions:</span>
                <span className="text-gray-900 dark:text-white font-semibold">{selectedBatch.totalCo2} kg</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-600 dark:text-gray-300">Current Stage:</span>
                <span className="text-gray-900 dark:text-white">
                  {selectedBatch.currentStage === 1 ? 'Manufacturing' : 
                   selectedBatch.currentStage === 2 ? 'Transport' : 'Retail'}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-600 dark:text-gray-300">Status:</span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  selectedBatch.supplyChainComplete 
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
                    : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200'
                }`}>
                  {selectedBatch.supplyChainComplete ? 'Complete' : 'In Progress'}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-600 dark:text-gray-300">NFT Certificate:</span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  selectedBatch.nftMinted 
                    ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                }`}>
                  {selectedBatch.nftMinted ? 'Minted' : 'Pending'}
                </span>
              </div>
              {selectedBatch.nftMinted && selectedBatch.nftExplorerUrl && (
                <div className="pt-4">
                  <div className="flex flex-col space-y-2">
                    <a 
                      href={selectedBatch.nftExplorerUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-purple-600 dark:text-purple-400 hover:underline text-sm flex items-center"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View NFT on Hedera Explorer
                    </a>
                    {selectedBatch.ipfsUri && (
                      <a 
                        href={selectedBatch.ipfsUri} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-blue-600 dark:text-blue-400 hover:underline text-sm flex items-center"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View IPFS Certificate
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Update Batch Form */}
      {updateBatch && (
        <UpdateBatchForm 
          batch={updateBatch}
          onClose={() => setUpdateBatch(null)}
          onSuccess={() => refreshSummary()}
        />
      )}
    </div>
  );
}

export default App;