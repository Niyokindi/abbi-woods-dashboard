import { useEffect, useState } from 'react';
import { fetchAppleMusicPlaces, fetchAppleMusicStreams, fetchApplePlaylistHistory, fetchAppleTrackPlaylistCounts, fetchTotalStreams } from '../lib/data';
import type { AppleMusicPlace, AppleMusicTrackStream, ApplePlaylistHistoryRecord, AppleTrackPlaylistCount } from '../types';
import { AppleMusicMap } from './AppleMusicMap';
import { AppleKPICard } from './AppleKPICard';
import { ApplePlaylistTrendChart } from './ApplePlaylistTrendChart';
import { AppleTrackPlaylistChart } from './AppleTrackPlaylistChart';
import { AppleTrackEngagementChart } from './AppleTrackEngagementChart';
import { AppleTopPlacesChart } from './AppleTopPlacesChart';
import { AppleTrackPlaysChart } from './AppleTrackPlaysChart';
import { AppleInsights } from './AppleInsights';

import { Link, useLocation } from 'react-router-dom';

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link to={to}>
      <button 
        className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
          active 
            ? 'bg-[#FA243C] text-white' 
            : 'bg-[#282828] text-white hover:bg-[#333]'
        }`}
      >
        {children}
      </button>
    </Link>
  );
};

export const AppleDashboard = () => {
  const [placesData, setPlacesData] = useState<AppleMusicPlace[]>([]);
  const [streamsData, setStreamsData] = useState<AppleMusicTrackStream[]>([]);
  const [playlistHistory, setPlaylistHistory] = useState<ApplePlaylistHistoryRecord[]>([]);
  const [trackPlaylistCounts, setTrackPlaylistCounts] = useState<AppleTrackPlaylistCount[]>([]);
  const [spotifyTotal, setSpotifyTotal] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [places, streams, history, trackCounts, spotifyData] = await Promise.all([
            fetchAppleMusicPlaces(),
            fetchAppleMusicStreams(),
            fetchApplePlaylistHistory(),
            fetchAppleTrackPlaylistCounts(),
            fetchTotalStreams()
        ]);
        setPlacesData(places);
        setStreamsData(streams);
        setPlaylistHistory(history);
        setTrackPlaylistCounts(trackCounts);
        if (spotifyData.length > 0) {
            setSpotifyTotal(spotifyData[spotifyData.length - 1].streams);
        }
      } catch (error) {
        console.error("Failed to load Apple Music data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <div className="text-[#FA243C] text-xl font-medium animate-pulse">Loading Apple Music data...</div>
      </div>
    );
  }

  // Calculate Totals
  const totalPlays = streamsData.reduce((sum, item) => sum + item.plays, 0);
  const totalShazams = streamsData.reduce((sum, item) => sum + item.shazamCount, 0);
  const totalRadioSpins = streamsData.reduce((sum, item) => sum + item.radioSpins, 0);
  const totalPurchases = streamsData.reduce((sum, item) => sum + item.purchases, 0);
  const totalAvgDailyListeners = placesData.reduce((sum, item) => sum + item.avgDailyListeners, 0);

  const multiplier = spotifyTotal > 0 ? totalPlays / spotifyTotal : 0;
  const multiplierText = `${multiplier.toFixed(1)}X`;

  // Calculate Correlations/Insights
  // 1. Plays vs Playlists
  // Find track with most playlists
  const mostPlaylistedTrack = [...trackPlaylistCounts].sort((a, b) => b.count - a.count)[0];
  // Find track with most plays
  const mostPlayedTrack = [...streamsData].sort((a, b) => b.plays - a.plays)[0];
  
  let playlistCorrelationText = "Calculating...";
  if (mostPlaylistedTrack && mostPlayedTrack) {
    if (mostPlaylistedTrack.song === mostPlayedTrack.song) {
        playlistCorrelationText = `There is a positive correlation. "${mostPlayedTrack.song}" has the most plays (${mostPlayedTrack.plays.toLocaleString()}) and also the highest number of playlists (${mostPlaylistedTrack.count}).`;
    } else {
        playlistCorrelationText = `There appears to be an inverse or weak correlation in this dataset. "${mostPlaylistedTrack.song}" appears on the most playlists (${mostPlaylistedTrack.count}), but "${mostPlayedTrack.song}" has the highest number of plays (${mostPlayedTrack.plays.toLocaleString()}). This suggests that while playlisting is important, other factors (like viral moments or algorithmic traction) might be driving plays for top tracks.`;
    }
  }

  // 2. Plays vs Shazams
  const mostShazamedTrack = [...streamsData].sort((a, b) => b.shazamCount - a.shazamCount)[0];
  let shazamCorrelationText = "Calculating...";
  if (mostShazamedTrack && mostPlayedTrack) {
      if (mostShazamedTrack.song === mostPlayedTrack.song) {
          shazamCorrelationText = `Strong positive correlation observed. "${mostPlayedTrack.song}" leads in both Plays (${mostPlayedTrack.plays.toLocaleString()}) and Shazams (${mostShazamedTrack.shazamCount.toLocaleString()}). High Shazam counts are a strong indicator of organic discovery and listener intent, directly translating to higher stream counts.`;
      } else {
          shazamCorrelationText = `Interesting divergence. "${mostShazamedTrack.song}" has the most Shazams, but "${mostPlayedTrack.song}" has more plays. This might indicate that "${mostPlayedTrack.song}" is being played from known sources (library, playlists) while "${mostShazamedTrack.song}" is currently being discovered by new listeners.`;
      }
  }

  return (
    <div className="min-h-screen bg-[#121212] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#282828]">
           <div>
             <h1 className="text-4xl font-bold text-white tracking-tighter mb-2">Artist Dashboard</h1>
             <p className="text-[#b3b3b3] text-lg">Apple Music Performance</p>
           </div>
           
           <nav className="flex gap-3">
             <NavLink to="/">Spotify</NavLink>
             <NavLink to="/apple">Apple Music</NavLink>
             <NavLink to="/youtube">YouTube</NavLink>
             <NavLink to="/social">Social Media</NavLink>
           </nav>
        </header>
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            <AppleKPICard 
                title="Apple vs Spotify" 
                value={multiplierText}
                subtext="Stream Multiplier"
                tooltip="Ratio of total Apple Music streams to Spotify streams."
            />
            <AppleKPICard 
                title="Total Plays" 
                value={totalPlays.toLocaleString()} 
                subtext="Cumulative Plays"
                tooltip="Total number of plays across all tracks on Apple Music."
            />
            <AppleKPICard 
                title="Avg Daily Listeners" 
                value={totalAvgDailyListeners.toLocaleString()} 
                subtext="Global Average"
                tooltip="Sum of average daily listeners across all regions."
            />
            <AppleKPICard 
                title="Shazam Count" 
                value={totalShazams.toLocaleString()} 
                subtext="Total Shazams"
                tooltip="Total number of times tracks have been Shazamed."
            />
            <AppleKPICard 
                title="Radio Spins" 
                value={totalRadioSpins.toLocaleString()} 
                subtext="Total Spins"
                tooltip="Total number of radio spins across all reported stations."
            />
            <AppleKPICard 
                title="Purchases" 
                value={totalPurchases.toLocaleString()} 
                subtext="Total Purchases"
                tooltip="Total number of song purchases on iTunes/Apple Music."
            />
        </div>

        <div className="space-y-8">
           <AppleMusicMap data={placesData} />
           <AppleTopPlacesChart data={placesData} />
           <ApplePlaylistTrendChart data={playlistHistory} />
           
           {/* Insights Section */}
           <AppleInsights 
             playlistCorrelation={playlistCorrelationText} 
             shazamCorrelation={shazamCorrelationText} 
           />

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <AppleTrackPlaysChart data={streamsData} />
              <AppleTrackPlaylistChart data={trackPlaylistCounts} />
              <AppleTrackEngagementChart data={streamsData} />
           </div>
        </div>
      </div>
    </div>
  );
};
