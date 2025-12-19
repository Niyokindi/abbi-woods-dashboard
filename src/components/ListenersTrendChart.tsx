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
import { Info } from 'lucide-react';
import type { ListenerHistoryRecord } from '../types';

interface ListenersTrendChartProps {
  data: ListenerHistoryRecord[];
}

const HeaderWithTooltip = ({ title, tooltip }: { title: string; tooltip: string }) => (
  <div className="flex items-center gap-2 mb-6 group relative w-fit">
    <h3 className="text-xl font-bold text-white">{title}</h3>
    <Info size={16} className="text-[#b3b3b3] cursor-help" />
    <div className="absolute left-0 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#1DB954] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
      <p className="text-xs text-white">{tooltip}</p>
    </div>
  </div>
);

export const ListenersTrendChart: React.FC<ListenersTrendChartProps> = ({ data }) => {
  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828]">
      <HeaderWithTooltip 
        title="Monthly Listeners Trend" 
        tooltip="Fluctuation of monthly listeners over time."
      />
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 10,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#282828" vertical={false} />
            <XAxis 
              dataKey="date" 
              tickFormatter={(str) => {
                const d = new Date(str);
                return d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
              }}
              minTickGap={45}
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
              contentStyle={{ backgroundColor: '#282828', border: 'none', borderRadius: '4px', color: '#fff' }}
              itemStyle={{ color: '#1DB954' }}
              labelStyle={{ color: '#b3b3b3' }}
              labelFormatter={(label) => new Date(label).toLocaleDateString()}
            />
            <Line
              type="monotone"
              dataKey="listeners"
              stroke="#1DB954"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#1DB954', stroke: '#fff' }}
              name="Monthly Listeners"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};


