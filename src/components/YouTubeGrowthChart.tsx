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
import type { YouTubeViewRecord, YouTubeSubscriberRecord } from '../types';
import { Info } from 'lucide-react';

interface YouTubeGrowthChartProps {
  viewData: YouTubeViewRecord[];
  subscriberData: YouTubeSubscriberRecord[];
}

export const YouTubeGrowthChart: React.FC<YouTubeGrowthChartProps> = ({ viewData, subscriberData }) => {
  // Helper to format dates
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
      {/* Views Growth */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative group">
        <div className="flex items-center gap-2 mb-4">
            <h3 className="text-xl font-bold text-white">Daily Views Growth</h3>
            <div className="group relative">
                <Info size={16} className="text-[#b3b3b3] cursor-help" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FF0000] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    <p className="text-xs text-white">Daily change in channel views.</p>
                </div>
            </div>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={viewData}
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
                stroke="#b3b3b3"
                tick={{ fill: '#b3b3b3', fontSize: 12 }}
                tickLine={{ stroke: '#282828' }}
                axisLine={{ stroke: '#282828' }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #FF0000', borderRadius: '4px', color: '#fff' }}
                itemStyle={{ color: '#FF0000' }}
                labelStyle={{ color: '#b3b3b3' }}
                labelFormatter={(label) => new Date(label).toLocaleDateString()}
              />
              <Line
                type="monotone"
                dataKey="change"
                name="Daily Views"
                stroke="#FF0000"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6, fill: '#FF0000', stroke: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Subscriber Growth */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative group">
        <div className="flex items-center gap-2 mb-4">
            <h3 className="text-xl font-bold text-white">Total Subscribers</h3>
            <div className="group relative">
                <Info size={16} className="text-[#b3b3b3] cursor-help" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FF0000] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    <p className="text-xs text-white">Cumulative subscriber count over time.</p>
                </div>
            </div>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={subscriberData}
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
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #FF0000', borderRadius: '4px', color: '#fff' }}
                itemStyle={{ color: '#FF0000' }}
                labelStyle={{ color: '#b3b3b3' }}
                labelFormatter={(label) => new Date(label).toLocaleDateString()}
              />
              <Line
                type="monotone"
                dataKey="subscribers"
                name="Total Subscribers"
                stroke="#ffffff"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6, fill: '#ffffff', stroke: '#FF0000' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

