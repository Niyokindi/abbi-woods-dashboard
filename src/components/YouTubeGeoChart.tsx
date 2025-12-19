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
import type { YouTubeGeoData } from '../types';
import { Info } from 'lucide-react';

interface YouTubeGeoChartProps {
  data: YouTubeGeoData[];
}

export const YouTubeGeoChart: React.FC<YouTubeGeoChartProps> = ({ data }) => {
  const topCountries = data.slice(0, 10);

  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative group">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-xl font-bold text-white">Top 10 Countries (Subscribers)</h3>
        <div className="group relative">
            <Info size={16} className="text-[#b3b3b3] cursor-help" />
             <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FF0000] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                <p className="text-xs text-white">Countries with the highest number of subscribers.</p>
            </div>
        </div>
      </div>
      
      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={topCountries}
            margin={{
              top: 5,
              right: 40,
              left: 40,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#282828" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis 
              type="category" 
              dataKey="country" 
              stroke="#b3b3b3"
              tick={{ fill: '#b3b3b3', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              width={100}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#282828', border: '1px solid #FF0000', borderRadius: '4px', color: '#fff' }}
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              itemStyle={{ color: '#fff' }}
            />
            <Bar dataKey="subscribers" fill="#FF0000" radius={[0, 4, 4, 0]}>
              <LabelList dataKey="subscribers" position="right" fill="#fff" fontSize={12} fontWeight="bold" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

