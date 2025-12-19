import React, { useMemo } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { scaleLinear } from 'd3-scale';
import { Tooltip } from 'react-tooltip';
import type { AppleMusicPlace } from '../types';

interface AppleMusicMapProps {
  data: AppleMusicPlace[];
}

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export const AppleMusicMap: React.FC<AppleMusicMapProps> = ({ data }) => {
  const [tooltipContent, setTooltipContent] = React.useState('');

  // Use Apple Music color: #FA243C
  const appleColorScale = useMemo(() => {
    const maxPlays = Math.max(...data.map(d => d.plays));
    return scaleLinear<string>()
      .domain([0, maxPlays])
      .range(["#282828", "#FA243C"]);
  }, [data]);

  return (
    <div className="w-full bg-[#181818] p-6 rounded-lg shadow border border-[#282828] relative">
      <h3 className="text-xl font-bold text-white mb-6">Global Reach (Apple Music)</h3>
      <div className="h-[500px] w-full border border-[#282828] rounded bg-[#121212] overflow-hidden">
        <ComposableMap projectionConfig={{ scale: 140 }} width={800} height={400}>
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }: { geographies: any[] }) =>
                geographies.map((geo) => {
                  const d = data.find((s) => s.country === geo.properties.name || 
                    (s.country === "United States" && geo.properties.name === "United States of America") ||
                    (s.country === "China mainland" && geo.properties.name === "China") || 
                    (s.country === "Korea, Republic of" && geo.properties.name === "South Korea")
                  );
                  
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={d ? appleColorScale(d.plays) : "#282828"}
                      stroke="#121212"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: "none" },
                        hover: { fill: d ? "#ff4d63" : "#333", outline: "none" },
                        pressed: { outline: "none" },
                      }}
                      onMouseEnter={() => {
                        if (d) {
                          setTooltipContent(`
                            <div class="text-center">
                              <strong>${d.country}</strong><br/>
                              Plays: ${d.plays.toLocaleString()}<br/>
                              Avg Daily: ${d.avgDailyListeners.toLocaleString()}<br/>
                              Radio Spins: ${d.radioSpins.toLocaleString()}<br/>
                              Shazams: ${d.shazams.toLocaleString()}
                            </div>
                          `);
                        } else {
                          setTooltipContent(`${geo.properties.name}`);
                        }
                      }}
                      onMouseLeave={() => {
                        setTooltipContent("");
                      }}
                      data-tooltip-id="my-tooltip"
                      data-tooltip-html={tooltipContent}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
        <Tooltip id="my-tooltip" style={{ backgroundColor: "#282828", border: "1px solid #FA243C", borderRadius: "4px" }} />
      </div>
    </div>
  );
};

