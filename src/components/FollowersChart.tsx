import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { FollowerRecord } from '../types';

interface FollowersChartProps {
  data: FollowerRecord[];
}

export const FollowersChart: React.FC<FollowersChartProps> = ({ data }) => {
  const calculations = useMemo(() => {
    if (data.length === 0) return { mayToSep: 0, sepToNov: 0 };
    // ... existing calculation logic ...
    const findClosestValue = (targetDate: string) => {
        let found = data[0];
        for (const record of data) {
            if (record.date <= targetDate) {
                found = record;
            } else {
                break;
            }
        }
        return found.followers;
    };

    const startVal = data[0].followers; 
    const currentVal = data[data.length - 1].followers;
    const totalGained = currentVal - startVal;

    const sepEndVal = findClosestValue('2025-09-30');
    const novEndVal = findClosestValue('2025-11-30');

    const calcChange = (start: number, end: number) => {
        if (start === 0) return 0;
        return ((end - start) / start) * 100;
    };

    return {
        mayToSep: calcChange(startVal, sepEndVal),
        sepToNov: calcChange(sepEndVal, novEndVal),
        totalGained
    };
  }, [data]);

  // Calculate monthly ticks (last day of each month present in data)
  const monthlyTicks = useMemo(() => {
    if (data.length === 0) return [];
    
    const ticks: string[] = [];
    const groupedByMonth = new Map<string, string[]>();

    data.forEach(record => {
      // YYYY-MM
      const monthKey = record.date.substring(0, 7);
      if (!groupedByMonth.has(monthKey)) {
        groupedByMonth.set(monthKey, []);
      }
      groupedByMonth.get(monthKey)?.push(record.date);
    });

    // For each month, pick the last date
    groupedByMonth.forEach((dates) => {
       // dates are sorted because data is sorted
       ticks.push(dates[dates.length - 1]);
    });

    return ticks;
  }, [data]);

  const formatPercent = (val: number) => `${val > 0 ? '+' : ''}${val.toFixed(1)}%`;

  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
            <h3 className="text-xl font-bold leading-6 text-white">Followers Trend</h3>
            <p className="text-sm text-[#b3b3b3] mt-1">
                Gained since May 28, 2025: <span className="text-white font-bold">+{calculations?.totalGained?.toLocaleString() ?? 0}</span>
            </p>
        </div>
        
        {/* Custom Legend for Growth */}
        <div className="mt-4 sm:mt-0 flex gap-4 text-sm">
             <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#1DB954]"></span>
                <span className="text-[#b3b3b3]">May '25 - Sep '25: <span className="text-white font-medium">{formatPercent(calculations.mayToSep)}</span></span>
             </div>
             <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-[#1DB954]"></span>
                <span className="text-[#b3b3b3]">Sep '25 - Nov '25: <span className="text-white font-medium">{formatPercent(calculations.sepToNov)}</span></span>
             </div>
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
                ticks={monthlyTicks}
                tickFormatter={(str) => {
                const d = new Date(str);
                // Show Month Year for clarity since it's a long trend
                return d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
                }}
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
                contentStyle={{ backgroundColor: '#282828', border: 'none', borderRadius: '4px', color: '#fff' }}
                itemStyle={{ color: '#1DB954' }}
                labelStyle={{ color: '#b3b3b3' }}
                labelFormatter={(label) => new Date(label).toLocaleDateString()}
            />
            <Line
                type="monotone"
                dataKey="followers"
                stroke="#1DB954"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: '#1DB954', stroke: '#fff' }}
                name="Total Followers"
            />
            </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

