interface RiskBadgeProps {
  level: 'NONE' | 'LOW' | 'MODERATE' | 'HIGH' | 'SEVERE';
  size?: 'sm' | 'md' | 'lg';
}

const RiskBadge: React.FC<RiskBadgeProps> = ({ level, size = 'md' }) => {
  const colors = {
    NONE: 'bg-gray-100 text-gray-700',
    LOW: 'bg-success-50 text-success-700',
    MODERATE: 'bg-warning-50 text-warning-700',
    HIGH: 'bg-danger-50 text-danger-700',
    SEVERE: 'bg-red-100 text-red-900',
  };

  const sizes = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  };

  return (
    <span className={`inline-flex items-center rounded-full font-medium ${colors[level]} ${sizes[size]}`}>
      {level}
    </span>
  );
};

export default RiskBadge;
