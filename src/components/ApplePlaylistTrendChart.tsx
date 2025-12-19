import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { ApplePlaylistHistoryRecord } from '../types';
import { Info } from 'lucide-react';

interface ApplePlaylistTrendChartProps {
  data: ApplePlaylistHistoryRecord[];
}

export const ApplePlaylistTrendChart: React.FC<ApplePlaylistTrendChartProps> = ({ data }) => {
  const monthlyTicks = React.useMemo(() => {
    if (data.length === 0) return [];
    const ticks: string[] = [];
    const seenMonths = new Set<string>();

    const sortedData = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    sortedData.forEach((record, index) => {
        const date = new Date(record.date);
        const yearMonth = `${date.getFullYear()}-${date.getMonth()}`;
        
        const nextRecordDate = sortedData[index + 1] ? new Date(sortedData[index + 1].date) : null;
        const isLastDayOfMonth = !nextRecordDate || nextRecordDate.getMonth() !== date.getMonth();

        if (isLastDayOfMonth && !seenMonths.has(yearMonth)) {
            ticks.push(record.date);
            seenMonths.add(yearMonth);
        }
    });
    return ticks;
  }, [data]);

  const latestCount = React.useMemo(() => {
    if (data.length === 0) return 0;
    const sortedData = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return sortedData[sortedData.length - 1].playlistCount;
  }, [data]);

  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] space-y-6 relative group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">Playlist Evolution</h3>
            <div className="group relative">
                <Info size={16} className="text-[#b3b3b3] cursor-help" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FA243C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    <p className="text-xs text-white">Trend of total playlist adds over time on Apple Music.</p>
                </div>
            </div>
        </div>
        <div className="text-right">
             <p className="text-sm font-medium text-[#b3b3b3] uppercase tracking-wider">Total Playlists</p>
             <p className="text-2xl font-bold text-white">{latestCount}</p>
        </div>
      </div>
      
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
              ticks={monthlyTicks}
              interval={0}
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
              itemStyle={{ color: '#FA243C' }}
              labelStyle={{ color: '#b3b3b3' }}
              labelFormatter={(label) => new Date(label).toLocaleDateString()}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Line
              type="monotone"
              dataKey="playlistCount"
              name="Total Playlists"
              stroke="#FA243C"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#FA243C', stroke: '#fff' }}
            />
            <Line
              type="monotone"
              dataKey="editorialPlaylistCount"
              name="Editorial Playlists"
              stroke="#ffffff"
              strokeWidth={2}
              dot={false}
              strokeDasharray="5 5"
              activeDot={{ r: 4, fill: '#ffffff', stroke: '#FA243C' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

