// Progress Card with animation

const ProgressCard = ({ 
  title, 
  percentage, 
  description, 
  color = "primary",
  icon 
}) => {
  const colorClasses = {
    primary: "from-primary-500 to-primary-600",
    success: "from-success-500 to-success-600",
    warning: "from-warning-500 to-warning-600",
    accent: "from-accent-500 to-accent-600",
  };

  return (
    <div className="border dark:border-gray-700 rounded-xl p-4 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          {icon && <div className="text-2xl">{icon}</div>}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
            {description && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
            )}
          </div>
        </div>
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {percentage}%
        </span>
      </div>
      
      <div className="progress-bar">
        <div
          className={`progress-fill bg-gradient-to-r ${colorClasses[color]}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressCard;
