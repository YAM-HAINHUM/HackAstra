import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Brain, Lightbulb } from 'lucide-react';

const AIInsightCard = ({ 
  title = "AI Learning Insight", 
  insights = [],
  confidence = 85,
  type = "recommendation" 
}) => {
  const icons = {
    recommendation: <Lightbulb className="w-5 h-5" />,
    analysis: <Brain className="w-5 h-5" />,
    trend: <TrendingUp className="w-5 h-5" />,
    default: <Sparkles className="w-5 h-5" />
  };

  const getConfidenceColor = (score) => {
    if (score >= 80) return "text-success-600 dark:text-success-400";
    if (score >= 60) return "text-warning-600 dark:text-warning-400";
    return "text-error-600 dark:text-error-400";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card-ai relative overflow-hidden"
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 via-primary-500/5 to-transparent animate-pulse-slow pointer-events-none"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="p-2 bg-gradient-to-br from-accent-500 to-primary-500 rounded-xl text-white"
            >
              {icons[type] || icons.default}
            </motion.div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-500" />
                {title}
              </h3>
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-500 dark:text-gray-400 mr-2">
                  AI Confidence:
                </span>
                <span className={`text-xs font-semibold ${getConfidenceColor(confidence)}`}>
                  {confidence}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="mb-4">
          <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-accent-500 to-primary-500 rounded-full"
            />
          </div>
        </div>

        {/* Insights */}
        <div className="space-y-3">
          {insights.length > 0 ? (
            insights.map((insight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * idx }}
                className="flex items-start space-x-2 text-sm"
              >
                <span className="text-accent-500 mt-0.5">✨</span>
                <p className="text-gray-700 dark:text-gray-300">{insight}</p>
              </motion.div>
            ))
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400 italic">
              Keep learning! AI insights will appear here based on your progress.
            </p>
          )}
        </div>

        {/* Footer Badge */}
        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
          <span className="badge-accent text-xs">
            🤖 Powered by AI
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default AIInsightCard;
