import { useEffect, useState } from 'react';
import { 
  fetchInstagramGeoData, 
  fetchInstagramCityData, 
  fetchInstagramDemographics, 
  fetchInstagramGrowth, 
  fetchInstagramEngagement 
} from '../lib/data';
import type { 
  InstagramGeoData, 
  InstagramCityData, 
  InstagramDemographic, 
  InstagramGrowthRecord, 
  InstagramEngagementRecord 
} from '../types';
import { SocialKPICard } from './SocialKPICard';
import { InstagramDemographicsChart } from './InstagramDemographicsChart';
import { InstagramGeoChart } from './InstagramGeoChart';
import { InstagramGrowthChart } from './InstagramGrowthChart';
import { InstagramFanScoreChart } from './InstagramFanScoreChart';
import { Link, useLocation } from 'react-router-dom';

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link to={to}>
      <button 
        className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
          active 
            ? 'bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] text-white' 
            : 'bg-[#282828] text-white hover:bg-[#333]'
        }`}
      >
        {children}
      </button>
    </Link>
  );
};

export const SocialDashboard = () => {
  const [geoData, setGeoData] = useState<InstagramGeoData[]>([]);
  const [cityData, setCityData] = useState<InstagramCityData[]>([]);
  const [followerDemographics, setFollowerDemographics] = useState<InstagramDemographic[]>([]);
  const [likeDemographics, setLikeDemographics] = useState<InstagramDemographic[]>([]);
  const [growthData, setGrowthData] = useState<InstagramGrowthRecord[]>([]);
  const [likesData, setLikesData] = useState<InstagramEngagementRecord[]>([]);
  const [commentsData, setCommentsData] = useState<InstagramEngagementRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [geo, city, followerDemo, likeDemo, growth, likes, comments] = await Promise.all([
          fetchInstagramGeoData(),
          fetchInstagramCityData(),
          fetchInstagramDemographics('followers'),
          fetchInstagramDemographics('likes'),
          fetchInstagramGrowth(),
          fetchInstagramEngagement('likes'),
          fetchInstagramEngagement('comments')
        ]);
        setGeoData(geo);
        setCityData(city);
        setFollowerDemographics(followerDemo);
        setLikeDemographics(likeDemo);
        setGrowthData(growth);
        setLikesData(likes);
        setCommentsData(comments);
      } catch (error) {
        console.error("Failed to load Instagram data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-[#E1306C] text-xl font-medium animate-pulse">Loading Instagram data...</div>
      </div>
    );
  }

  // KPI Calculations
  const totalFollowers = growthData.length > 0 ? growthData[growthData.length - 1].followers : 0;
  
  const avgLikes = likesData.length > 0 
    ? likesData[likesData.length - 1].count 
    : 0;

  const avgComments = commentsData.length > 0
    ? commentsData[commentsData.length - 1].count
    : 0;

  // Engagement Rate = (Avg Likes + Avg Comments) / Followers * 100
  const engagementRate = totalFollowers > 0 
    ? ((avgLikes + avgComments) / totalFollowers) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-[#121212] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#282828]">
           <div>
             <h1 className="text-4xl font-bold text-white tracking-tighter mb-2">Artist Dashboard</h1>
             <p className="text-[#b3b3b3] text-lg">Social Media Performance</p>
           </div>
           
           <nav className="flex gap-3">
             <NavLink to="/">Spotify</NavLink>
             <NavLink to="/apple">Apple Music</NavLink>
             <NavLink to="/youtube">YouTube</NavLink>
             <NavLink to="/social">Social Media</NavLink>
           </nav>
        </header>
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <SocialKPICard 
                title="Total Followers" 
                value={totalFollowers.toLocaleString()} 
                subtext="Current Audience"
                tooltip="Total number of Instagram followers."
            />
            <SocialKPICard 
                title="Avg Likes" 
                value={avgLikes.toLocaleString()} 
                subtext="Per Post"
                tooltip="Average number of likes per post based on recent activity."
            />
            <SocialKPICard 
                title="Avg Comments" 
                value={avgComments.toLocaleString()} 
                subtext="Per Post"
                tooltip="Average number of comments per post based on recent activity."
            />
            <SocialKPICard 
                title="Engagement Rate" 
                value={`${engagementRate.toFixed(2)}%`} 
                subtext="Interaction Rate"
                tooltip="(Avg Likes + Avg Comments) / Total Followers * 100"
            />
        </div>

        <div className="space-y-8">
           {/* Growth Charts */}
           <InstagramGrowthChart data={growthData} />
           
           {/* Demographics */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <InstagramDemographicsChart data={followerDemographics} title="Follower Demographics" />
              <InstagramDemographicsChart data={likeDemographics} title="Liker Demographics" />
           </div>

           {/* Geography */}
           <InstagramGeoChart countryData={geoData} cityData={cityData} />
           
           {/* Fan Score Analysis */}
           <InstagramFanScoreChart data={cityData} />
        </div>
      </div>
    </div>
  );
};

