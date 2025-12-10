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
import { Info } from 'lucide-react';
import type { CityAudience, CountryAudience } from '../types';

interface AudienceLocationChartProps {
  topCities: CityAudience[];
  topCountries: CountryAudience[];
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

export const AudienceLocationChart: React.FC<AudienceLocationChartProps> = ({ topCities, topCountries }) => {
  const renderCustomLabel = (props: any) => {
    const { x, y, width, height, value } = props;
    // Put label inside bar if enough space, otherwise outside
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
      {/* Top Cities */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828]">
        <HeaderWithTooltip 
          title="Top 5 Cities" 
          tooltip="The cities with the highest number of monthly listeners."
        />
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={topCities}
              margin={{
                top: 5,
                right: 50, // space for label
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#282828" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis 
                type="category" 
                dataKey="city" 
                stroke="#b3b3b3"
                tick={{ fill: '#b3b3b3', fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                width={100}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #282828', borderRadius: '4px', color: '#fff' }}
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="listeners" fill="#1DB954" radius={[0, 4, 4, 0]}>
                <LabelList dataKey="listeners" content={renderCustomLabel} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Countries */}
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828]">
        <HeaderWithTooltip 
          title="Top 5 Countries" 
          tooltip="The countries with the highest aggregate number of monthly listeners."
        />
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={topCountries}
              margin={{
                top: 5,
                right: 50,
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
                contentStyle={{ backgroundColor: '#282828', border: '1px solid #282828', borderRadius: '4px', color: '#fff' }}
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="listeners" fill="#1DB954" radius={[0, 4, 4, 0]}>
                <LabelList dataKey="listeners" content={renderCustomLabel} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
