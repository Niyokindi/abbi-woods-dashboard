import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import type { AppleMusicTrackStream } from '../types';
import { Info } from 'lucide-react';

interface AppleTrackPlaysChartProps {
  data: AppleMusicTrackStream[];
}

export const AppleTrackPlaysChart: React.FC<AppleTrackPlaysChartProps> = ({ data }) => {
  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] space-y-6 relative group">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-xl font-bold text-white">Plays per Song</h3>
        <div className="group relative">
            <Info size={16} className="text-[#b3b3b3] cursor-help" />
             <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FA243C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                <p className="text-xs text-white">Total number of plays for each song on Apple Music.</p>
            </div>
        </div>
      </div>
      
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#282828" vertical={false} />
            <XAxis 
              dataKey="song" 
              stroke="#b3b3b3"
              tick={{ fill: '#b3b3b3', fontSize: 12 }}
              tickLine={{ stroke: '#282828' }}
              axisLine={{ stroke: '#282828' }}
            />
            <YAxis 
              stroke="#b3b3b3"
              tick={{ fill: '#b3b3b3', fontSize: 12 }}
              tickLine={{ stroke: '#282828' }}
              axisLine={{ stroke: '#282828' }}
              tickFormatter={(value) => {
                if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
                return value;
              }}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#282828', border: '1px solid #FA243C', borderRadius: '4px', color: '#fff' }}
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              itemStyle={{ color: '#FA243C' }}
              formatter={(value: number) => [value.toLocaleString(), 'Plays']}
            />
            <Bar dataKey="plays" name="Plays" fill="#FA243C" radius={[4, 4, 0, 0]}>
              <LabelList 
                dataKey="plays" 
                position="top" 
                fill="#fff" 
                fontSize={12} 
                fontWeight="bold" 
                formatter={(value: any) => value.toLocaleString()}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

