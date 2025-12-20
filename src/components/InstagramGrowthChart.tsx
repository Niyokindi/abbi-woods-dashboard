import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { InstagramGrowthRecord } from '../types';
import { Info } from 'lucide-react';

interface InstagramGrowthChartProps {
  data: InstagramGrowthRecord[];
}

export const InstagramGrowthChart: React.FC<InstagramGrowthChartProps> = ({ data }) => {
  const totalGained = React.useMemo(() => {
    if (data.length < 2) return null;
    return data[data.length - 1].followers - data[0].followers;
  }, [data]);

  const startDate = React.useMemo(() => {
    if (data.length === 0) return '';
    return new Date(data[0].date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
  }, [data]);

  // Helper to format dates
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative group">
      <div className="flex items-center justify-between mb-4">
        <div>
            <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">Follower Growth</h3>
                <div className="group relative">
                    <Info size={16} className="text-[#b3b3b3] cursor-help" />
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#E1306C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                        <p className="text-xs text-white">Total follower count over time.</p>
                    </div>
                </div>
            </div>
            {totalGained !== null && (
                <p className="text-sm text-[#b3b3b3] mt-1">
                    Gained since {startDate}: <span className="text-white font-bold">+{totalGained.toLocaleString()}</span>
                </p>
            )}
        </div>
      </div>
      
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#282828" vertical={false} />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              minTickGap={30}
              stroke="#b3b3b3"
              tick={{ fill: '#b3b3b3', fontSize: 12 }}
              tickLine={{ stroke: '#282828' }}
              axisLine={{ stroke: '#282828' }}
            />
            <YAxis 
              domain={['auto', 'auto']}
              stroke="#b3b3b3"
              tick={{ fill: '#b3b3b3', fontSize: 12 }}
              tickLine={{ stroke: '#282828' }}
              axisLine={{ stroke: '#282828' }}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#282828', border: '1px solid #E1306C', borderRadius: '4px', color: '#fff' }}
              itemStyle={{ color: '#E1306C' }}
              labelStyle={{ color: '#b3b3b3' }}
              labelFormatter={(label) => new Date(label).toLocaleDateString()}
            />
            <Line
              type="monotone"
              dataKey="followers"
              name="Followers"
              stroke="#E1306C"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: '#E1306C', stroke: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

