import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';

const StudentClusteringChart = ({ data = [] }) => {
  // Sample data if none provided - clustering students by engagement vs performance
  const clusterData = data.length > 0 ? data : [
    // High performers, high engagement
    { name: 'Sarah M.', engagement: 92, performance: 95, cluster: 'Star Students' },
    { name: 'David K.', engagement: 88, performance: 92, cluster: 'Star Students' },
    { name: 'Emily R.', engagement: 90, performance: 88, cluster: 'Star Students' },
    
    // High performers, low engagement
    { name: 'Michael B.', engagement: 45, performance: 85, cluster: 'Natural Talent' },
    { name: 'Lisa W.', engagement: 50, performance: 90, cluster: 'Natural Talent' },
    
    // Low performers, high engagement
    { name: 'John D.', engagement: 85, performance: 55, cluster: 'Hard Workers' },
    { name: 'Maria G.', engagement: 88, performance: 60, cluster: 'Hard Workers' },
    { name: 'Alex P.', engagement: 82, performance: 58, cluster: 'Hard Workers' },
    
    // Low performers, low engagement
    { name: 'Chris T.', engagement: 35, performance: 40, cluster: 'At Risk' },
    { name: 'Nina S.', engagement: 42, performance: 45, cluster: 'At Risk' },
    
    // Average
    { name: 'Kevin L.', engagement: 65, performance: 70, cluster: 'Average' },
    { name: 'Amy C.', engagement: 70, performance: 68, cluster: 'Average' },
    { name: 'Tom H.', engagement: 62, performance: 72, cluster: 'Average' },
  ];

  const clusters = {
    'Star Students': '#22c55e',
    'Natural Talent': '#3b82f6',
    'Hard Workers': '#a855f7',
    'Average': '#f59e0b',
    'At Risk': '#ef4444',
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
            {data.name}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Engagement: {data.engagement}%
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Performance: {data.performance}%
          </p>
          <p className="text-xs font-medium mt-1" style={{ color: clusters[data.cluster] }}>
            {data.cluster}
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
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Student Performance Clusters
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Engagement vs Performance analysis
        </p>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
          <XAxis
            type="number"
            dataKey="engagement"
            name="Engagement"
            unit="%"
            domain={[0, 100]}
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            label={{ value: 'Engagement Score', position: 'bottom', fill: '#6b7280', fontSize: 12 }}
          />
          <YAxis
            type="number"
            dataKey="performance"
            name="Performance"
            unit="%"
            domain={[0, 100]}
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            label={{ value: 'Performance Score', angle: -90, position: 'left', fill: '#6b7280', fontSize: 12 }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
          <Scatter data={clusterData} shape="circle">
            {clusterData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={clusters[entry.cluster]} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(clusters).map(([label, color]) => (
            <div key={label} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: color }}
              ></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-success-50 dark:bg-success-900/20 rounded-lg">
          <p className="text-xs text-gray-600 dark:text-gray-400">Star Students</p>
          <p className="text-lg font-bold text-success-600 dark:text-success-400">
            {clusterData.filter(s => s.cluster === 'Star Students').length}
          </p>
        </div>
        <div className="text-center p-3 bg-warning-50 dark:bg-warning-900/20 rounded-lg">
          <p className="text-xs text-gray-600 dark:text-gray-400">Need Support</p>
          <p className="text-lg font-bold text-warning-600 dark:text-warning-400">
            {clusterData.filter(s => s.cluster === 'Hard Workers').length}
          </p>
        </div>
        <div className="text-center p-3 bg-error-50 dark:bg-error-900/20 rounded-lg">
          <p className="text-xs text-gray-600 dark:text-gray-400">At Risk</p>
          <p className="text-lg font-bold text-error-600 dark:text-error-400">
            {clusterData.filter(s => s.cluster === 'At Risk').length}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default StudentClusteringChart;
