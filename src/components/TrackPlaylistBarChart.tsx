import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import { Info } from 'lucide-react';
import type { TrackPlaylistStat } from '../types';

interface TrackPlaylistBarChartProps {
  data: TrackPlaylistStat[];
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

export const TrackPlaylistBarChart: React.FC<TrackPlaylistBarChartProps> = ({ data }) => {
  const renderCountLabel = (props: any) => {
    const { x, y, width, index } = props;
    // data is available from closure
    const item = data[index];
    if (!item) return null;
    const total = item.editorialCount + item.nonEditorialCount;
    return (
      <text x={x + width / 2} y={y - 8} fill="#fff" textAnchor="middle" fontSize={12} fontWeight="bold">
        {total.toLocaleString()}
      </text>
    );
  };

  const renderReachLabel = (props: any) => {
    const { x, y, width, index } = props;
    const item = data[index];
    if (!item) return null;
    const total = item.editorialReach + item.nonEditorialReach;
    
    let formatted = total.toLocaleString();
    if (total >= 1000000) formatted = `${(total / 1000000).toFixed(1)}M`;
    else if (total >= 1000) formatted = `${(total / 1000).toFixed(1)}K`;

    return (
      <text x={x + width / 2} y={y - 8} fill="#fff" textAnchor="middle" fontSize={12} fontWeight="bold">
        {formatted}
      </text>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
      {/* Count Chart */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828]">
        <HeaderWithTooltip 
          title="Playlists Count per Song" 
          tooltip="Total number of playlists featuring this track, broken down by Editorial (curated by Spotify) vs Non-Editorial."
        />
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
                dataKey="name" 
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
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #282828', borderRadius: '4px', color: '#fff' }}
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend 
                 wrapperStyle={{ color: '#b3b3b3', paddingTop: '20px' }}
              />
              <Bar dataKey="editorialCount" name="Editorial" stackId="a" fill="#1DB954" />
              <Bar dataKey="nonEditorialCount" name="Non-Editorial" stackId="a" fill="#535353">
                <LabelList content={renderCountLabel} position="top" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Reach Chart */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828]">
        <HeaderWithTooltip 
          title="Playlists Reach per Song" 
          tooltip="Total potential audience (reach) from all playlists featuring this track."
        />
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
                dataKey="name" 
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
                  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
                  return value;
                }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #282828', borderRadius: '4px', color: '#fff' }}
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                itemStyle={{ color: '#fff' }}
                formatter={(value: number) => [value.toLocaleString(), undefined]}
              />
              <Legend 
                 wrapperStyle={{ color: '#b3b3b3', paddingTop: '20px' }}
              />
              <Bar dataKey="editorialReach" name="Editorial" stackId="a" fill="#1DB954" />
              <Bar dataKey="nonEditorialReach" name="Non-Editorial" stackId="a" fill="#535353">
                <LabelList content={renderReachLabel} position="top" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
