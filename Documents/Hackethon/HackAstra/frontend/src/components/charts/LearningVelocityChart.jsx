import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { motion } from 'framer-motion';

const LearningVelocityChart = ({ data = [] }) => {
  // Sample data if none provided
  const chartData = data.length > 0 ? data : [
    { date: 'Week 1', score: 65, timeSpent: 120 },
    { date: 'Week 2', score: 72, timeSpent: 150 },
    { date: 'Week 3', score: 68, timeSpent: 135 },
    { date: 'Week 4', score: 78, timeSpent: 180 },
    { date: 'Week 5', score: 85, timeSpent: 165 },
    { date: 'Week 6', score: 88, timeSpent: 195 },
    { date: 'Week 7', score: 92, timeSpent: 210 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
            {payload[0].payload.date}
          </p>
          <p className="text-sm text-primary-600">
            Score: {payload[0].value}%
          </p>
          <p className="text-sm text-accent-600">
            Time: {payload[1].value} mins
          </p>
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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Learning Velocity
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Performance vs Time Spent
          </p>
        </div>
        <div className="badge-primary">
          📈 Trending Up
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
          <XAxis 
            dataKey="date" 
            stroke="#6b7280" 
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#6b7280" 
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ fontSize: '14px' }}
            iconType="circle"
          />
          <Area
            type="monotone"
            dataKey="score"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#colorScore)"
            name="Score (%)"
          />
          <Area
            type="monotone"
            dataKey="timeSpent"
            stroke="#a855f7"
            strokeWidth={2}
            fill="url(#colorTime)"
            name="Time (mins)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default LearningVelocityChart;
