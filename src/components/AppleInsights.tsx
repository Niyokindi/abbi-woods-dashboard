import React from 'react';
import { Lightbulb, TrendingUp, AlertCircle } from 'lucide-react';

interface InsightProps {
  playlistCorrelation: string;
  shazamCorrelation: string;
}

export const AppleInsights: React.FC<InsightProps> = ({ playlistCorrelation, shazamCorrelation }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <TrendingUp size={100} className="text-[#FA243C]" />
        </div>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-[#FA243C] bg-opacity-20 rounded-full">
            <Lightbulb size={24} className="text-[#FA243C]" />
          </div>
          <h3 className="text-xl font-bold text-white">Shazam Correlation</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">
          {shazamCorrelation}
        </p>
      </div>

      <div className="bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <AlertCircle size={100} className="text-[#FA243C]" />
        </div>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-[#FA243C] bg-opacity-20 rounded-full">
            <Lightbulb size={24} className="text-[#FA243C]" />
          </div>
          <h3 className="text-xl font-bold text-white">Playlist Correlation</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">
          {playlistCorrelation}
        </p>
      </div>
    </div>
  );
};

