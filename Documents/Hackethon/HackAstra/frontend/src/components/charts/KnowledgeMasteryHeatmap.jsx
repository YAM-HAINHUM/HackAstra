import { motion } from 'framer-motion';
import { useState } from 'react';

const KnowledgeMasteryHeatmap = ({ topics = [] }) => {
  // Sample data if none provided
  const sampleTopics = topics.length > 0 ? topics : [
    { name: 'JavaScript Basics', mastery: 95, difficulty: 'Easy' },
    { name: 'React Hooks', mastery: 85, difficulty: 'Medium' },
    { name: 'State Management', mastery: 70, difficulty: 'Medium' },
    { name: 'TypeScript', mastery: 60, difficulty: 'Hard' },
    { name: 'Testing', mastery: 45, difficulty: 'Hard' },
    { name: 'Performance', mastery: 55, difficulty: 'Hard' },
    { name: 'CSS Flexbox', mastery: 90, difficulty: 'Easy' },
    { name: 'API Integration', mastery: 75, difficulty: 'Medium' },
  ];

  const [hoveredTopic, setHoveredTopic] = useState(null);

  const getMasteryColor = (mastery) => {
    if (mastery >= 80) return 'bg-success-500 dark:bg-success-600';
    if (mastery >= 60) return 'bg-warning-500 dark:bg-warning-600';
    if (mastery >= 40) return 'bg-orange-500 dark:bg-orange-600';
    return 'bg-error-500 dark:bg-error-600';
  };

  const getMasteryLabel = (mastery) => {
    if (mastery >= 80) return 'Expert';
    if (mastery >= 60) return 'Proficient';
    if (mastery >= 40) return 'Learning';
    return 'Beginner';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Knowledge Mastery Heatmap
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Your expertise across different topics
        </p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-6 flex-wrap">
        <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">Mastery Level:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-success-500"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Expert (80%+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-warning-500"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Proficient (60-79%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-500"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Learning (40-59%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-error-500"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Beginner (&lt;40%)</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {sampleTopics.map((topic, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            onHoverStart={() => setHoveredTopic(topic.name)}
            onHoverEnd={() => setHoveredTopic(null)}
            className={`relative p-4 rounded-xl ${getMasteryColor(topic.mastery)} bg-opacity-20 dark:bg-opacity-30 hover:bg-opacity-30 dark:hover:bg-opacity-40 transition-all cursor-pointer group`}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`text-2xl font-bold mb-1 ${getMasteryColor(topic.mastery).replace('bg-', 'text-')}`}>
                {topic.mastery}%
              </div>
              <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                {topic.name}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {topic.difficulty}
              </div>
            </div>
            
            {/* Tooltip on hover */}
            {hoveredTopic === topic.name && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-2 left-1/2 transform -translate-x-1/2 -translate-y-full z-10"
              >
                <div className="bg-gray-900 dark:bg-gray-700 text-white px-3 py-2 rounded-lg shadow-lg whitespace-nowrap text-xs">
                  {getMasteryLabel(topic.mastery)}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900 dark:bg-gray-700"></div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            Average Mastery:
          </span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {Math.round(sampleTopics.reduce((acc, t) => acc + t.mastery, 0) / sampleTopics.length)}%
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default KnowledgeMasteryHeatmap;
