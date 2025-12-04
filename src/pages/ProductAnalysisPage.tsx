import React, { useState } from 'react';
import { allergenApi } from '../api/allergen';
import { type ProductAnalysisResponse, type IngredientAnalysis } from '../types/allergen.types';
import toast from 'react-hot-toast';

const ProductAnalysisPage: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ProductAnalysisResponse | null>(null);
  const [expandedIngredient, setExpandedIngredient] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!productName.trim()) {
      toast.error('Please enter a product name');
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    try {
      const result = await allergenApi.analyzeProduct({ productName: productName.trim() });
      setAnalysis(result);
      toast.success('Analysis complete!');
    } catch (error: any) {
      console.error('Analysis failed:', error);
      toast.error(error.response?.data?.message || 'Failed to analyze product');
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'NONE': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'LOW': return 'bg-green-100 text-green-700 border-green-300';
      case 'MODERATE': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'HIGH': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'SEVERE': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'text-green-600';
      case 'MODERATE': return 'text-yellow-600';
      case 'HIGH': return 'text-orange-600';
      case 'SEVERE': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" 
              style={{ fontFamily: "'Outfit', sans-serif" }}>
            Product Analysis
          </h1>
          <p className="text-lg text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
            Enter a product name to analyze its ingredients for allergen risks
          </p>
        </div>

        {/* Search Form */}
        <div className="mb-8 animate-slide-up">
          <form onSubmit={handleAnalyze} className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-8">
            <div className="space-y-4">
              <label htmlFor="productName" className="block text-lg font-semibold text-gray-700" 
                     style={{ fontFamily: "'Inter', sans-serif" }}>
                Product Name
              </label>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  id="productName"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g., CeraVe Hydrating Facial Cleanser"
                  className="flex-1 px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 placeholder-gray-400"
                  disabled={isLoading}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                <button
                  type="submit"
                  disabled={isLoading || !productName.trim()}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 min-w-[160px]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      Analyze
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-12 text-center animate-pulse">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full mb-4">
              <svg className="animate-spin h-8 w-8 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Analyzing Product...
            </h3>
            <p className="text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
              This may take up to 60 seconds for first-time analysis
            </p>
          </div>
        )}

        {/* Results */}
        {analysis && !isLoading && (
          <div className="space-y-6 animate-fade-in">
            {/* Summary Card */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2" 
                      style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {analysis.productName}
                  </h2>
                  <p className="text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Analysis complete • {analysis.totalIngredients} ingredients analyzed
                  </p>
                </div>
                <div className={`px-6 py-3 rounded-xl border-2 font-bold ${getRiskColor(analysis.overallRiskLevel)}`}
                     style={{ fontFamily: "'Inter', sans-serif" }}>
                  {analysis.overallRiskLevel} RISK
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="text-sm text-gray-600 mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Total Ingredients
                  </div>
                  <div className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {analysis.totalIngredients}
                  </div>
                </div>
                <div className="bg-red-50 rounded-xl p-6">
                  <div className="text-sm text-red-600 mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    High Risk Ingredients
                  </div>
                  <div className="text-3xl font-bold text-red-600" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {analysis.highRiskIngredients}
                  </div>
                </div>
                <div className={`rounded-xl p-6 ${
                  analysis.overallRiskLevel === 'LOW' ? 'bg-green-50' :
                  analysis.overallRiskLevel === 'MODERATE' ? 'bg-yellow-50' : 'bg-orange-50'
                }`}>
                  <div className={`text-sm mb-1 ${
                    analysis.overallRiskLevel === 'LOW' ? 'text-green-600' :
                    analysis.overallRiskLevel === 'MODERATE' ? 'text-yellow-600' : 'text-orange-600'
                  }`} style={{ fontFamily: "'Inter', sans-serif" }}>
                    Risk Level
                  </div>
                  <div className={`text-3xl font-bold ${
                    analysis.overallRiskLevel === 'LOW' ? 'text-green-600' :
                    analysis.overallRiskLevel === 'MODERATE' ? 'text-yellow-600' : 'text-orange-600'
                  }`} style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {analysis.overallRiskLevel}
                  </div>
                </div>
              </div>

              {analysis.recommendations.length > 0 && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <h3 className="text-sm font-semibold text-blue-900 mb-2" 
                      style={{ fontFamily: "'Inter', sans-serif" }}>
                    💡 Recommendations
                  </h3>
                  <ul className="space-y-1">
                    {analysis.recommendations.map((rec, idx) => (
                      <li key={idx} className="text-sm text-blue-700" 
                          style={{ fontFamily: "'Inter', sans-serif" }}>
                        • {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Ingredients List */}
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6" 
                  style={{ fontFamily: "'Outfit', sans-serif" }}>
                Detailed Ingredient Analysis
              </h3>
              
              <div className="space-y-4">
                {Object.entries(analysis.detailedAnalysis).map(([ingredientName, ingredientData]: [string, IngredientAnalysis]) => {
                  const isExpanded = expandedIngredient === ingredientName;
                  
                  return (
                    <div key={ingredientName} className="border border-gray-200 rounded-xl overflow-hidden transition-all hover:shadow-md">
                      <button
                        onClick={() => setExpandedIngredient(isExpanded ? null : ingredientName)}
                        className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <div className={`px-3 py-1 rounded-lg text-sm font-semibold border ${getRiskColor(ingredientData.riskAssessment.riskLevel)}`}
                               style={{ fontFamily: "'Inter', sans-serif" }}>
                            {ingredientData.riskAssessment.riskLevel}
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-gray-900" 
                                 style={{ fontFamily: "'Inter', sans-serif" }}>
                              {ingredientData.chemical.commonName}
                            </div>
                            {ingredientData.chemical.casNumber && (
                              <div className="text-sm text-gray-500" 
                                   style={{ fontFamily: "'Inter', sans-serif" }}>
                                CAS: {ingredientData.chemical.casNumber}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-600" 
                                style={{ fontFamily: "'Inter', sans-serif" }}>
                            {ingredientData.sideEffects.length} side effects
                          </span>
                          <svg 
                            className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-6 py-6 bg-white space-y-6 animate-expand">
                          {/* Chemical Info */}
                          <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-3" 
                                style={{ fontFamily: "'Inter', sans-serif" }}>
                              Chemical Information
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                              {ingredientData.chemical.iupacName && (
                                <div>
                                  <span className="text-gray-500">IUPAC Name:</span>
                                  <div className="text-gray-900 font-medium">{ingredientData.chemical.iupacName}</div>
                                </div>
                              )}
                              {ingredientData.chemical.molecularFormula && (
                                <div>
                                  <span className="text-gray-500">Formula:</span>
                                  <div className="text-gray-900 font-mono">{ingredientData.chemical.molecularFormula}</div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Side Effects */}
                          {ingredientData.sideEffects.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-3" 
                                  style={{ fontFamily: "'Inter', sans-serif" }}>
                                Known Side Effects
                              </h4>
                              <div className="space-y-3">
                                {ingredientData.sideEffects.map((effect, idx) => (
                                  <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex items-start justify-between mb-2">
                                      <div className="font-medium text-gray-900" 
                                           style={{ fontFamily: "'Inter', sans-serif" }}>
                                        {effect.effectType}
                                      </div>
                                      <span className={`text-xs font-semibold ${getSeverityColor(effect.severity)}`}
                                            style={{ fontFamily: "'Inter', sans-serif" }}>
                                        {effect.severity}
                                      </span>
                                    </div>
                                    <div className="text-sm text-gray-600 space-y-1" 
                                         style={{ fontFamily: "'Inter', sans-serif" }}>
                                      <div>Population: {effect.population}</div>
                                      <div>Prevalence: {(effect.prevalenceRate * 100).toFixed(1)}%</div>
                                      {effect.affectedBodyAreas.length > 0 && (
                                        <div>Affected areas: {effect.affectedBodyAreas.join(', ')}</div>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Warnings */}
                          {ingredientData.warnings.length > 0 && (
                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                              <h4 className="text-sm font-semibold text-yellow-900 mb-2" 
                                  style={{ fontFamily: "'Inter', sans-serif" }}>
                                ⚠️ Warnings
                              </h4>
                              <ul className="space-y-1">
                                {ingredientData.warnings.map((warning, idx) => (
                                  <li key={idx} className="text-sm text-yellow-700" 
                                      style={{ fontFamily: "'Inter', sans-serif" }}>
                                    • {warning}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Disclaimer */}
            {analysis.disclaimer && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                <p className="text-xs text-gray-600 leading-relaxed" 
                   style={{ fontFamily: "'Inter', sans-serif" }}>
                  <strong>Disclaimer:</strong> {analysis.disclaimer}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@700&family=Inter:wght@400;600;700&display=swap');
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes expand {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 2000px;
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s ease-out 0.1s both;
        }
        
        .animate-expand {
          animation: expand 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ProductAnalysisPage;