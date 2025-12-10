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
import type { TrackData } from '../types';

interface TrackLineChartProps {
  track: TrackData;
}

const MetricWithTooltip = ({ label, value, tooltip, valueColor = "text-white" }: { label: string, value: string | number, tooltip: string, valueColor?: string }) => (
  <div className="text-right group relative flex flex-col items-end">
    <div className="flex items-center gap-1 cursor-help">
      <p className="text-xs text-[#b3b3b3] uppercase tracking-wider">{label}</p>
      <Info size={12} className="text-[#b3b3b3]" />
    </div>
    <p className={`text-lg font-bold ${valueColor}`}>{value}</p>
    
    {/* Tooltip */}
    <div className="absolute top-full right-0 mt-2 w-48 p-2 bg-[#282828] border border-[#1DB954] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
      <p className="text-xs text-white text-center">{tooltip}</p>
    </div>
  </div>
);

export const TrackLineChart: React.FC<TrackLineChartProps> = ({ track }) => {
  const chartData = track.data.map(point => ({
    date: point.date,
    value: point.change,
  }));

  const averageDaily = React.useMemo(() => {
    if (track.data.length === 0) return 0;
    const totalChange = track.data.reduce((sum, point) => sum + point.change, 0);
    return Math.round(totalChange / track.data.length);
  }, [track.data]);

  const daysTo10k = React.useMemo(() => {
    if (track.data.length === 0) return null;
    
    const start = new Date(track.data[0].date).getTime();
    const milestone = track.data.find(point => point.streams >= 10000);
    
    if (!milestone) return null;

    const end = new Date(milestone.date).getTime();
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays; 
  }, [track.data]);

  const trackVelocity = React.useMemo(() => {
    if (daysTo10k === null || daysTo10k === 0) return null;
    return Math.round(10000 / daysTo10k);
  }, [daysTo10k]);

  return (
    <div className="h-80 w-full bg-[#181818] p-4 rounded-lg shadow border border-[#282828] relative">
      <div className="flex justify-between items-start mb-4 z-20 relative">
        <h3 className="text-lg font-bold leading-6 text-white">{track.name}</h3>
        <div className="flex gap-4">
            {trackVelocity !== null && (
               <MetricWithTooltip 
                 label="Velocity" 
                 value={trackVelocity.toLocaleString()} 
                 tooltip="Streams per day to reach 10k" 
               />
            )}
            {daysTo10k !== null && (
               <MetricWithTooltip 
                 label="Days to 10k" 
                 value={daysTo10k} 
                 tooltip="Days taken to reach 10,000 cumulative streams" 
               />
            )}
            <MetricWithTooltip 
              label="Avg Daily" 
              value={averageDaily.toLocaleString()} 
              tooltip="Average daily streams since release"
              valueColor="text-[#1DB954]"
            />
        </div>
      </div>
      <div className="h-[85%] w-full z-0 relative">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart
            data={chartData}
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
                return `${d.getMonth() + 1}/${d.getDate()}`;
                }}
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
                dataKey="value"
                stroke="#1DB954"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6, fill: '#1DB954', stroke: '#fff' }}
            />
            </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
