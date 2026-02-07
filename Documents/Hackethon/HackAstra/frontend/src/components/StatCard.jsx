// Animated Stat Card Component

const StatCard = ({ 
  title, 
  value, 
  icon, 
  color = "primary", 
  trend, 
  trendValue,
  gradient = false 
}) => {
  const colorClasses = {
    primary: "text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900/30",
    success: "text-success-600 dark:text-success-400 bg-success-100 dark:bg-success-900/30",
    warning: "text-warning-600 dark:text-warning-400 bg-warning-100 dark:bg-warning-900/30",
    error: "text-error-600 dark:text-error-400 bg-error-100 dark:bg-error-900/30",
    accent: "text-accent-600 dark:text-accent-400 bg-accent-100 dark:bg-accent-900/30",
  };

  const gradientClasses = {
    primary: "from-primary-500 to-primary-600",
    success: "from-success-500 to-success-600",
    warning: "from-warning-500 to-warning-600",
    error: "from-error-500 to-error-600",
    accent: "from-accent-500 to-accent-600",
  };

  return (
    <div className="stat-card group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
            {title}
          </p>
          <p className={`text-3xl font-bold ${gradient ? `bg-gradient-to-r ${gradientClasses[color]} bg-clip-text text-transparent` : colorClasses[color].split(' ')[0]}`}>
            {value}
          </p>
        </div>
        {icon && (
          <div className={`p-3 rounded-xl ${colorClasses[color]} group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
        )}
      </div>
      
      {trend && trendValue && (
        <div className="flex items-center text-sm">
          <span className={`flex items-center ${trend === 'up' ? 'text-success-600' : 'text-error-600'}`}>
            {trend === 'up' ? '↑' : '↓'}
            <span className="ml-1 font-medium">{trendValue}</span>
          </span>
          <span className="ml-2 text-gray-500 dark:text-gray-400">vs last month</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
