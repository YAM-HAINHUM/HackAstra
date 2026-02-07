import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const PerformanceRadarChart = ({ data = [] }) => {
  // Sample data if none provided
  const chartData = data.length > 0 ? data : [
    { subject: 'Problem Solving', strength: 85, weak: 45 },
    { subject: 'Code Quality', strength: 78, weak: 60 },
    { subject: 'Speed', strength: 90, weak: 50 },
    { subject: 'Debugging', strength: 70, weak: 40 },
    { subject: 'Architecture', strength: 65, weak: 55 },
    { subject: 'Testing', strength: 72, weak: 35 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
            {payload[0].payload.subject}
          </p>
          <p className="text-sm text-success-600">
            Strength: {payload[0].value}%
          </p>
          {payload[1] && (
            <p className="text-sm text-error-600">
              Weak: {payload[1].value}%
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="card"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Skill Analysis
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Your strengths and areas for improvement
        </p>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <RadarChart data={chartData}>
          <PolarGrid stroke="#e5e7eb" className="dark:stroke-gray-700" />
          <PolarAngleAxis 
            dataKey="subject" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 100]}
            stroke="#6b7280"
            style={{ fontSize: '10px' }}
          />
          <Radar
            name="Strengths"
            dataKey="strength"
            stroke="#22c55e"
            fill="#22c55e"
            fillOpacity={0.3}
            strokeWidth={2}
          />
          <Radar
            name="Needs Work"
            dataKey="weak"
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.2}
            strokeWidth={2}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-success-500"></div>
          <span className="text-sm text-gray-600 dark:text-gray-400">Strengths</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-error-500"></div>
          <span className="text-sm text-gray-600 dark:text-gray-400">Needs Work</span>
        </div>
      </div>
    </motion.div>
  );
};

export default PerformanceRadarChart;
