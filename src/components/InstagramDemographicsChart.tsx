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
  LabelList,
} from 'recharts';
import type { InstagramDemographic } from '../types';
import { Info } from 'lucide-react';

interface InstagramDemographicsChartProps {
  data: InstagramDemographic[];
  title: string;
}

export const InstagramDemographicsChart: React.FC<InstagramDemographicsChartProps> = ({ data, title }) => {
  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative group">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <div className="group relative">
            <Info size={16} className="text-[#b3b3b3] cursor-help" />
             <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#E1306C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                <p className="text-xs text-white">Age and gender distribution.</p>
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
              dataKey="ageGroup" 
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
              tickFormatter={(val) => `${val}%`}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#282828', border: '1px solid #E1306C', borderRadius: '4px', color: '#fff' }}
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              itemStyle={{ color: '#fff' }}
              formatter={(val: number) => [`${val}%`, undefined]}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="malePercentage" name="Male" fill="#405DE6" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="malePercentage" position="top" fill="#fff" fontSize={10} formatter={(val: any) => val > 0 ? `${val}%` : ''} />
            </Bar>
            <Bar dataKey="femalePercentage" name="Female" fill="#E1306C" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="femalePercentage" position="top" fill="#fff" fontSize={10} formatter={(val: any) => val > 0 ? `${val}%` : ''} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

