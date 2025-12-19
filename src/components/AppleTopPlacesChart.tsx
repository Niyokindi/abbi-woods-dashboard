import React, { useMemo } from 'react';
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
import type { AppleMusicPlace } from '../types';
import { Info } from 'lucide-react';

interface AppleTopPlacesChartProps {
  data: AppleMusicPlace[];
}

export const AppleTopPlacesChart: React.FC<AppleTopPlacesChartProps> = ({ data }) => {
  const { topShazams, topRadioSpins } = useMemo(() => {
    const sortedByShazams = [...data].sort((a, b) => b.shazams - a.shazams).slice(0, 5);
    const sortedByRadio = [...data].sort((a, b) => b.radioSpins - a.radioSpins).slice(0, 5);
    return { topShazams: sortedByShazams, topRadioSpins: sortedByRadio };
  }, [data]);

  const renderCustomLabel = (props: any) => {
    const { x, y, width, height, value } = props;
    if (value === 0) return null;
    return (
      <text 
        x={x + width + 5} 
        y={y + height / 2 + 4} 
        fill="#fff" 
        textAnchor="start" 
        fontSize={12} 
        fontWeight="bold"
      >
        {value.toLocaleString()}
      </text>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
      {/* Top Shazams */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative group">
        <div className="flex items-center gap-2 mb-4">
            <h3 className="text-xl font-bold text-white">Top 5 Countries (Shazams)</h3>
            <div className="group relative">
                <Info size={16} className="text-[#b3b3b3] cursor-help" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FA243C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    <p className="text-xs text-white">Countries with the most Shazams.</p>
                </div>
            </div>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={topShazams}
              margin={{
                top: 5,
                right: 40,
                left: 20,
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
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #FA243C', borderRadius: '4px', color: '#fff' }}
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="shazams" fill="#FA243C" radius={[0, 4, 4, 0]}>
                <LabelList dataKey="shazams" content={renderCustomLabel} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Radio Spins */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative group">
         <div className="flex items-center gap-2 mb-4">
            <h3 className="text-xl font-bold text-white">Top 5 Countries (Radio)</h3>
            <div className="group relative">
                <Info size={16} className="text-[#b3b3b3] cursor-help" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-[#282828] border border-[#FA243C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    <p className="text-xs text-white">Countries with the most Radio Spins.</p>
                </div>
            </div>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={topRadioSpins}
              margin={{
                top: 5,
                right: 40,
                left: 20,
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
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #FA243C', borderRadius: '4px', color: '#fff' }}
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="radioSpins" fill="#ffffff" radius={[0, 4, 4, 0]}>
                <LabelList dataKey="radioSpins" content={renderCustomLabel} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

