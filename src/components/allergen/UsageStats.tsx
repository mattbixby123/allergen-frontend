import { useAuth } from '../../context/AuthContext';

const UsageStats: React.FC = () => {
  const { user } = useAuth();

  if (!user?.usage) return null;

  const { totalTokensUsed, estimatedCost, analysesRun } = user.usage;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card">
        <p className="text-sm text-gray-600">Analyses Run</p>
        <p className="text-3xl font-bold text-primary-600">{analysesRun}</p>
      </div>
      <div className="card">
        <p className="text-sm text-gray-600">Tokens Used</p>
        <p className="text-3xl font-bold text-gray-900">{totalTokensUsed.toLocaleString()}</p>
      </div>
      <div className="card">
        <p className="text-sm text-gray-600">Estimated Cost</p>
        <p className="text-3xl font-bold text-success-600">${estimatedCost.toFixed(4)}</p>
      </div>
    </div>
  );
};

export default UsageStats;
