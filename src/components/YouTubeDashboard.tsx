import { useEffect, useState } from 'react';
import { 
  fetchYouTubeGeoData, 
  fetchYouTubeDemographics, 
  fetchYouTubeViews, 
  fetchYouTubeSubscribers, 
  fetchYouTubeLikes 
} from '../lib/data';
import type { 
  YouTubeGeoData, 
  YouTubeDemographic, 
  YouTubeViewRecord, 
  YouTubeSubscriberRecord, 
  YouTubeLikeRecord 
} from '../types';
import { YouTubeKPICard } from './YouTubeKPICard';
import { YouTubeDemographicsChart } from './YouTubeDemographicsChart';
import { YouTubeGeoChart } from './YouTubeGeoChart';
import { YouTubeGrowthChart } from './YouTubeGrowthChart';
import { Link, useLocation } from 'react-router-dom';

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link to={to}>
      <button 
        className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
          active 
            ? 'bg-[#FF0000] text-white' 
            : 'bg-[#282828] text-white hover:bg-[#333]'
        }`}
      >
        {children}
      </button>
    </Link>
  );
};

export const YouTubeDashboard = () => {
  const [geoData, setGeoData] = useState<YouTubeGeoData[]>([]);
  const [subDemographics, setSubDemographics] = useState<YouTubeDemographic[]>([]);
  const [commentDemographics, setCommentDemographics] = useState<YouTubeDemographic[]>([]);
  const [viewData, setViewData] = useState<YouTubeViewRecord[]>([]);
  const [subscriberData, setSubscriberData] = useState<YouTubeSubscriberRecord[]>([]);
  const [likeData, setLikeData] = useState<YouTubeLikeRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [geo, subDemo, commentDemo, views, subs, likes] = await Promise.all([
          fetchYouTubeGeoData(),
          fetchYouTubeDemographics('subscribers'),
          fetchYouTubeDemographics('comments'),
          fetchYouTubeViews(),
          fetchYouTubeSubscribers(),
          fetchYouTubeLikes()
        ]);
        setGeoData(geo);
        setSubDemographics(subDemo);
        setCommentDemographics(commentDemo);
        setViewData(views);
        setSubscriberData(subs);
        setLikeData(likes);
      } catch (error) {
        console.error("Failed to load YouTube data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-[#FF0000] text-xl font-medium animate-pulse">Loading YouTube data...</div>
      </div>
    );
  }

  // KPI Calculations
  const totalSubscribers = subscriberData.length > 0 ? subscriberData[subscriberData.length - 1].subscribers : 0;
  const totalViews = viewData.length > 0 ? viewData[viewData.length - 1].views : 0;
  
  // Avg Daily Views Growth
  const avgDailyViews = viewData.length > 0 
    ? Math.round(viewData.reduce((sum, item) => sum + item.change, 0) / viewData.length)
    : 0;

  // Engagement Multiplier (Views per Subscriber)
  const engagementMultiplier = totalSubscribers > 0 ? (totalViews / totalSubscribers) : 0;
  const engagementText = `${engagementMultiplier.toFixed(1)}x`;

  // Total Likes (Assuming cumulative or sum of changes - based on CSV inspection earlier it seemed like 'Data' column values were small integers, likely daily likes)
  const totalLikes = likeData.reduce((sum, item) => sum + item.likes, 0);

  return (
    <div className="min-h-screen bg-[#121212] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#282828]">
           <div>
             <h1 className="text-4xl font-bold text-white tracking-tighter mb-2">Artist Dashboard</h1>
             <p className="text-[#b3b3b3] text-lg">YouTube Performance</p>
           </div>
           
           <nav className="flex gap-3">
             <NavLink to="/">Spotify</NavLink>
             <NavLink to="/apple">Apple Music</NavLink>
             <NavLink to="/youtube">YouTube</NavLink>
             <NavLink to="/social">Social Media</NavLink>
           </nav>
        </header>
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <YouTubeKPICard 
                title="Total Channel Views" 
                value={totalViews.toLocaleString()} 
                subtext="Lifetime Views"
                tooltip="Cumulative views across the entire channel."
            />
            <YouTubeKPICard 
                title="Total Subscribers" 
                value={totalSubscribers.toLocaleString()} 
                subtext="Fanbase Size"
                tooltip="Current number of subscribers."
            />
            <YouTubeKPICard 
                title="Avg Daily Views" 
                value={avgDailyViews.toLocaleString()} 
                subtext="Channel Momentum"
                tooltip="Average number of new views per day."
            />
            <YouTubeKPICard 
                title="Views / Subscriber" 
                value={engagementText} 
                subtext="Engagement Multiplier"
                tooltip="Average number of views per subscriber. High numbers indicate broad reach beyond your subscriber base."
            />
            <YouTubeKPICard 
                title="Total Likes" 
                value={totalLikes.toLocaleString()} 
                subtext="Positive Sentiment"
                tooltip="Total likes accumulated in the selected period."
            />
        </div>

        <div className="space-y-8">
           {/* Growth Charts */}
           <YouTubeGrowthChart viewData={viewData} subscriberData={subscriberData} />
           
           {/* Demographics */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <YouTubeDemographicsChart data={subDemographics} title="Subscriber Demographics" />
              <YouTubeDemographicsChart data={commentDemographics} title="Commenter Demographics" />
           </div>

           {/* Geography */}
           <YouTubeGeoChart data={geoData} />
        </div>
      </div>
    </div>
  );
};

