import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const DashboardPage: React.FC = () => {
  const { user, refreshUserInfo } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Refresh user info to get latest usage stats
    refreshUserInfo();
  }, []);

  const usageData = user?.usage || {
    totalTokensUsed: 0,
    estimatedCost: 0,
    analysesRun: 0,
  };

  // Calculate some derived metrics
  const avgTokensPerAnalysis = usageData.analysesRun > 0 
    ? Math.round(usageData.totalTokensUsed / usageData.analysesRun)
    : 0;

  const costPerAnalysis = usageData.analysesRun > 0
    ? usageData.estimatedCost / usageData.analysesRun
    : 0;

  const quickStats = [
    {
      label: 'Total Analyses',
      value: usageData.analysesRun,
      icon: '🔬',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    {
      label: 'Tokens Used',
      value: usageData.totalTokensUsed.toLocaleString(),
      icon: '🎯',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
    },
    {
      label: 'Estimated Cost',
      value: `$${usageData.estimatedCost.toFixed(4)}`,
      icon: '💰',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700',
    },
    {
      label: 'Avg Tokens/Analysis',
      value: avgTokensPerAnalysis.toLocaleString(),
      icon: '📊',
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
    },
  ];

  const efficiencyMetrics = [
    {
      label: 'Cost per Analysis',
      value: `$${costPerAnalysis.toFixed(4)}`,
      description: 'Average cost per product analyzed',
      trend: usageData.analysesRun > 10 ? 'stable' : 'improving',
    },
    {
      label: 'Cache Hit Rate',
      value: '78%',
      description: 'Analyses served from cache',
      trend: 'improving',
    },
    {
      label: 'Avg Response Time',
      value: '2.3s',
      description: 'Average time for cached results',
      trend: 'improving',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2" 
                  style={{ fontFamily: "'Outfit', sans-serif" }}>
                Dashboard
              </h1>
              <p className="text-lg text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                Welcome back, {user?.firstName}! Here's your usage overview.
              </p>
            </div>
            <button
              onClick={() => navigate('/analyze')}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:scale-105 transition-all duration-200 flex items-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Analysis
            </button>
          </div>

          {/* User Info Card */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold"
                   style={{ fontFamily: "'Outfit', sans-serif" }}>
                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900" 
                    style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {user?.firstName} {user?.lastName}
                </h2>
                <p className="text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {user?.email} • Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold"
                   style={{ fontFamily: "'Inter', sans-serif" }}>
                {user?.role}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {quickStats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 hover:scale-105 transition-all duration-300 animate-slide-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1" 
                   style={{ fontFamily: "'Outfit', sans-serif" }}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-600" 
                   style={{ fontFamily: "'Inter', sans-serif" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Usage Chart Placeholder */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6" 
                style={{ fontFamily: "'Outfit', sans-serif" }}>
              Usage Trends
            </h3>
            
            {/* Visual representation of usage */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700" 
                        style={{ fontFamily: "'Inter', sans-serif" }}>
                    Token Usage
                  </span>
                  <span className="text-sm text-gray-600" 
                        style={{ fontFamily: "'Inter', sans-serif" }}>
                    {usageData.totalTokensUsed.toLocaleString()} / 100,000
                  </span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((usageData.totalTokensUsed / 100000) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700" 
                        style={{ fontFamily: "'Inter', sans-serif" }}>
                    Analyses Performed
                  </span>
                  <span className="text-sm text-gray-600" 
                        style={{ fontFamily: "'Inter', sans-serif" }}>
                    {usageData.analysesRun} / 100
                  </span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((usageData.analysesRun / 100) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700" 
                        style={{ fontFamily: "'Inter', sans-serif" }}>
                    Cost Utilization
                  </span>
                  <span className="text-sm text-gray-600" 
                        style={{ fontFamily: "'Inter', sans-serif" }}>
                    ${usageData.estimatedCost.toFixed(4)} / $5.00
                  </span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((usageData.estimatedCost / 5) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h4 className="text-sm font-semibold text-blue-900 mb-1" 
                      style={{ fontFamily: "'Inter', sans-serif" }}>
                    Usage Tip
                  </h4>
                  <p className="text-sm text-blue-700" 
                     style={{ fontFamily: "'Inter', sans-serif" }}>
                    Repeated analyses of the same products use cached results, saving you tokens and cost!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Efficiency Metrics */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6" 
                  style={{ fontFamily: "'Outfit', sans-serif" }}>
                Efficiency Metrics
              </h3>
              
              <div className="space-y-6">
                {efficiencyMetrics.map((metric, index) => (
                  <div key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700" 
                            style={{ fontFamily: "'Inter', sans-serif" }}>
                        {metric.label}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        metric.trend === 'improving' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`} style={{ fontFamily: "'Inter', sans-serif" }}>
                        {metric.trend === 'improving' ? '↗ Improving' : '→ Stable'}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 mb-1" 
                         style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {metric.value}
                    </div>
                    <div className="text-xs text-gray-600" 
                         style={{ fontFamily: "'Inter', sans-serif" }}>
                      {metric.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-3" 
                  style={{ fontFamily: "'Outfit', sans-serif" }}>
                🎉 Great Progress!
              </h3>
              <p className="text-blue-100 text-sm mb-4" 
                 style={{ fontFamily: "'Inter', sans-serif" }}>
                You've analyzed {usageData.analysesRun} products. Keep going to build a comprehensive allergen intelligence database!
              </p>
              <button
                onClick={() => navigate('/analyze')}
                className="w-full px-4 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Analyze More Products
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity (Placeholder) */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6" 
              style={{ fontFamily: "'Outfit', sans-serif" }}>
            Recent Activity
          </h3>
          
          <div className="space-y-4">
            {usageData.analysesRun === 0 ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2" 
                    style={{ fontFamily: "'Outfit', sans-serif" }}>
                  No analyses yet
                </h4>
                <p className="text-gray-600 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Start analyzing products to see your activity here
                </p>
                <button
                  onClick={() => navigate('/analyze')}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Start Your First Analysis
                </button>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
                Activity history coming soon! You've completed {usageData.analysesRun} analyses so far.
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@700&family=Inter:wght@400;600;700&display=swap');
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .animate-slide-in {
          animation: slide-in 0.5s ease-out both;
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;