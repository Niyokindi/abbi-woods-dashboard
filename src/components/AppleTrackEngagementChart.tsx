import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LabelList
} from 'recharts';
import type { AppleMusicTrackStream } from '../types';
import { Info } from 'lucide-react';

interface AppleTrackEngagementChartProps {
  data: AppleMusicTrackStream[];
}

export const AppleTrackEngagementChart: React.FC<AppleTrackEngagementChartProps> = ({ data }) => {
  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] space-y-6 relative group">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-xl font-bold text-white">Shazams & Radio Spins per Song</h3>
        <div className="group relative">
            <Info size={16} className="text-[#b3b3b3] cursor-help" />
             <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FA243C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                <p className="text-xs text-white">Breakdown of Shazams and Radio Spins for each track.</p>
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
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#282828', border: '1px solid #FA243C', borderRadius: '4px', color: '#fff' }}
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="shazamCount" name="Shazams" fill="#FA243C" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="shazamCount" position="top" fill="#fff" fontSize={12} fontWeight="bold" />
            </Bar>
            <Bar dataKey="radioSpins" name="Radio Spins" fill="#ffffff" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="radioSpins" position="top" fill="#fff" fontSize={12} fontWeight="bold" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

