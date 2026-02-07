import { motion } from 'framer-motion';

const EngagementFunnelChart = ({ data = [] }) => {
  // Sample data if none provided
  const funnelData = data.length > 0 ? data : [
    { stage: 'Enrolled', count: 1000, percentage: 100, color: 'bg-primary-500' },
    { stage: 'Started Learning', count: 850, percentage: 85, color: 'bg-primary-600' },
    { stage: 'Completed 50%', count: 620, percentage: 62, color: 'bg-accent-500' },
    { stage: 'Completed 75%', count: 480, percentage: 48, color: 'bg-accent-600' },
    { stage: 'Completed Course', count: 350, percentage: 35, color: 'bg-success-500' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Student Engagement Funnel
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Student progression through courses
        </p>
      </div>

      <div className="space-y-4">
        {funnelData.map((stage, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="relative"
          >
            {/* Stage Label */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {stage.stage}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {stage.count} students
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {stage.percentage}%
                </span>
              </div>
            </div>

            {/* Funnel Bar */}
            <div className="relative h-12 flex items-center">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stage.percentage}%` }}
                transition={{ duration: 0.8, delay: idx * 0.1 + 0.2 }}
                className={`h-full ${stage.color} rounded-r-lg shadow-md relative overflow-hidden`}
                style={{ 
                  clipPath: `polygon(0 0, ${100 - (idx * 2)}% 0, ${100 - ((idx + 1) * 2)}% 100%, 0% 100%)`,
                  maxWidth: '100%'
                }}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              </motion.div>
            </div>

            {/* Drop-off indicator */}
            {idx < funnelData.length - 1 && (
              <div className="mt-1 text-xs text-error-600 dark:text-error-400">
                ↓ {funnelData[idx].count - funnelData[idx + 1].count} students dropped
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Completion Rate</p>
            <p className="text-xl font-bold text-success-600 dark:text-success-400">
              {funnelData[funnelData.length - 1].percentage}%
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Drop-off</p>
            <p className="text-xl font-bold text-error-600 dark:text-error-400">
              {funnelData[0].count - funnelData[funnelData.length - 1].count}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EngagementFunnelChart;
