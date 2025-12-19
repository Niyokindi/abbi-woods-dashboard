import { useEffect, useState } from 'react';
import { fetchTotalStreams, fetchAllTracks, fetchFollowers, fetchPlaylistData, fetchTrackPlaylistStats, fetchAudienceBreakdown, fetchTrendMetrics, fetchMonthlyListenersHistory } from '../lib/data';
import type { StreamRecord, TrackData, FollowerRecord, PlaylistRecord, TrackPlaylistStat, CityAudience, CountryAudience, TrendMetrics, ListenerHistoryRecord } from '../types';
import { KPICard } from './KPICard';
import { TrackLineChart } from './TrackLineChart';
import { FollowersChart } from './FollowersChart';
import { PlaylistPieCharts } from './PlaylistPieCharts';
import { TrackPlaylistBarChart } from './TrackPlaylistBarChart';
import { AudienceLocationChart } from './AudienceLocationChart';
import { ListenersTrendChart } from './ListenersTrendChart';

import { Link, useLocation } from 'react-router-dom';

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const location = useLocation();
  const active = location.pathname === to;
  
  return (
    <Link to={to}>
      <button 
        className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
          active 
            ? 'bg-[#1DB954] text-black' 
            : 'bg-[#282828] text-white hover:bg-[#333]'
        }`}
      >
        {children}
      </button>
    </Link>
  );
};

export const Dashboard = () => {
  const [totalStreamsData, setTotalStreamsData] = useState<StreamRecord[]>([]);
  const [trackData, setTrackData] = useState<TrackData[]>([]);
  const [followersData, setFollowersData] = useState<FollowerRecord[]>([]);
  const [playlistData, setPlaylistData] = useState<PlaylistRecord[]>([]);
  const [trackPlaylistStats, setTrackPlaylistStats] = useState<TrackPlaylistStat[]>([]);
  const [audienceLocation, setAudienceLocation] = useState<{ topCities: CityAudience[], topCountries: CountryAudience[] } | null>(null);
  const [trendMetrics, setTrendMetrics] = useState<TrendMetrics | null>(null);
  const [listenerHistory, setListenerHistory] = useState<ListenerHistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [total, tracks, followers, playlists, trackStats, audience, trend, history] = await Promise.all([
          fetchTotalStreams(),
          fetchAllTracks(),
          fetchFollowers(),
          fetchPlaylistData(),
          fetchTrackPlaylistStats(),
          fetchAudienceBreakdown(),
          fetchTrendMetrics(),
          fetchMonthlyListenersHistory(),
        ]);
        setTotalStreamsData(total);
        setTrackData(tracks);
        setFollowersData(followers);
        setPlaylistData(playlists);
        setTrackPlaylistStats(trackStats);
        setAudienceLocation(audience);
        setTrendMetrics(trend);
        setListenerHistory(history);
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-[#1DB954] text-xl font-medium animate-pulse">Loading artist data...</div>
      </div>
    );
  }

  // Calculate KPIs
  const totalStreams = totalStreamsData.length > 0 
    ? totalStreamsData[totalStreamsData.length - 1].streams 
    : 0;
  
  const totalFollowers = followersData.length > 0
    ? followersData[followersData.length - 1].followers
    : 0;

  let averageDaily = 0;
  if (totalStreamsData.length > 0) {
    const totalChange = totalStreamsData.reduce((sum, record) => sum + record.change, 0);
    averageDaily = totalChange / totalStreamsData.length;
  }

  // Get latest playlist data
  const latestPlaylistData = playlistData.length > 0 ? playlistData[playlistData.length - 1] : null;

  return (
    <div className="min-h-screen bg-[#121212] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#282828]">
           <div>
             <h1 className="text-4xl font-bold text-white tracking-tighter mb-2">Artist Dashboard</h1>
             <p className="text-[#b3b3b3] text-lg">Spotify Performance Overview</p>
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
          <KPICard 
            title="Total Spotify Streams" 
            value={totalStreams.toLocaleString()} 
            subtext="Cumulative to date"
            tooltip="Total number of streams across all tracks since their release."
          />
          <KPICard 
            title="Average Daily Streams" 
            value={Math.round(averageDaily).toLocaleString()} 
            subtext="Across all tracks"
            tooltip="Average number of new streams generated per day across the entire catalog."
          />
          <KPICard 
            title="Total Spotify Followers" 
            value={totalFollowers.toLocaleString()} 
            subtext="Total Audience"
            tooltip="Current number of users following the artist profile on Spotify."
          />
          {trendMetrics && (
            <KPICard 
              title="Listener Trend Strength" 
              value={trendMetrics.status} 
              subtext={`Fluctuation: ${trendMetrics.volatility.toFixed(1)}%`}
              tooltip="Measures stability of monthly listeners. 'Strong' means consistent audience retention (low fluctuation), 'Weak' indicates high volatility."
            />
          )}
        </div>

        {/* Track Performance */}
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-white tracking-tight border-b border-[#282828] pb-4">Track Performance</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {trackData.map((track) => (
              <TrackLineChart key={track.name} track={track} />
            ))}
          </div>
        </div>

        {/* Audience Growth */}
        <div className="space-y-4">
           <h2 className="text-2xl font-bold text-white tracking-tight border-b border-[#282828] pb-4">Audience Growth</h2>
           <div className="grid grid-cols-1 gap-6">
             <FollowersChart data={followersData} />
             {listenerHistory.length > 0 && (
                <ListenersTrendChart data={listenerHistory} />
             )}
           </div>
           
           {/* Audience Location */}
           {audienceLocation && (
              <div className="mt-6">
                <AudienceLocationChart topCities={audienceLocation.topCities} topCountries={audienceLocation.topCountries} />
              </div>
           )}
        </div>

        {/* Playlist Analysis */}
        <div className="space-y-8">
           <h2 className="text-2xl font-bold text-white tracking-tight border-b border-[#282828] pb-4">Playlist Analysis</h2>
           
           {/* Aggregate Charts */}
           {latestPlaylistData && (
             <PlaylistPieCharts data={latestPlaylistData} />
           )}
           
           {/* Per Track Bar Chart */}
           {trackPlaylistStats.length > 0 && (
             <TrackPlaylistBarChart data={trackPlaylistStats} />
           )}
        </div>
      </div>
    </div>
  );
};
