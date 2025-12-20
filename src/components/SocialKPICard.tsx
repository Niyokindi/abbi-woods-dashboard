import { Info } from 'lucide-react';

// Social Theme Card (Instagram Gradient/Pink #E1306C)
export const SocialKPICard = ({ title, value, subtext, tooltip }: { title: string; value: string | number; subtext?: string; tooltip?: string }) => {
  return (
    <div className="bg-[#181818] overflow-hidden shadow rounded-lg p-5 border border-[#282828] relative group">
      <div className="flex items-center gap-2">
        <dt className="text-sm font-medium text-[#b3b3b3] truncate uppercase tracking-wider">{title}</dt>
        {tooltip && <Info size={14} className="text-[#b3b3b3] cursor-help" />}
      </div>
      
      <dd className="mt-2 text-4xl font-bold text-white tracking-tight">{value}</dd>
      {subtext && <p className="mt-2 text-sm text-[#E1306C] font-medium">{subtext}</p>}

      {/* Tooltip */}
      {tooltip && (
        <div className="absolute left-5 top-10 w-64 p-2 bg-[#282828] border border-[#E1306C] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
          <p className="text-xs text-white">{tooltip}</p>
        </div>
      )}
    </div>
  );
};

