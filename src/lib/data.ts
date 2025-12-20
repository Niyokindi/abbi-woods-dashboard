import Papa from 'papaparse';
import type { StreamRecord, TrackData, FollowerRecord, PlaylistRecord, TrackPlaylistStat, CityAudience, CountryAudience, TrendMetrics, ListenerHistoryRecord, AppleMusicPlace, AppleMusicTrackStream, ApplePlaylistHistoryRecord, AppleTrackPlaylistCount, YouTubeDemographic, YouTubeGeoData, YouTubeViewRecord, YouTubeSubscriberRecord, YouTubeLikeRecord, InstagramGeoData, InstagramCityData, InstagramDemographic, InstagramGrowthRecord, InstagramEngagementRecord } from '../types';

// Helper to parse CSV
const parseCSV = async <T>(url: string): Promise<T[]> => {
  const response = await fetch(url);
  const text = await response.text();
  return new Promise((resolve, reject) => {
    Papa.parse(text, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => resolve(results.data as T[]),
      error: (error: Error) => reject(error),
    });
  });
};

interface RawTotalStream {
  Date: string;
  streams: string;
  stream_change: string;
}

interface RawTrackStream {
  Date: string;
  'Spotify Streams': string;
  Change: string;
}

interface RawFollowerRecord {
  Date: string;
  Followers: string;
  'Followers Change': string;
}

interface RawPlaylistRecord {
  Date: string;
  'Editorial Playlist Count': string;
  'Non-Editorial Playlist Count': string;
  'Editorial Playlist Reach': string;
  'Non-Editorial Playlist Total Reach': string;
}

interface RawTrackPlaylistRecord {
  Date: string;
  'Non-Editorial Playlist Count': string;
  'Editorial Playlist Count': string;
  'Non-Editorial Playlist Reach': string;
  'Editorial Playlist Reach': string;
}

interface RawAudienceRecord {
  City: string;
  Country: string;
  'Spotify Monthly Listeners': string;
}

interface RawMonthlyListeners {
  Date: string;
  'Monthly Listeners': string;
}

interface RawApplePlace {
  'Countries or regions': string;
  PLAYS: string;
  'Avg. Daily Listeners': string;
  'Radio Spins': string;
  'SHAZAM COUNT': string;
}

interface RawAppleStream {
  Song: string;
  Plays: string;
  'Avg. Daily Listeners': string;
  'Shazam Count': string;
  'Radio Spins': string;
  Purchases: string;
}

interface RawApplePlaylistEvolution {
  Date: string;
  'Playlist Count': string;
  'Editorial Playlist Count': string;
}

interface RawAppleCurrentPlaylist {
  'Track Name': string;
}

interface RawYouTubeGeo {
  Rank: string;
  Country: string;
  Views: string;
  'Total % of YouTube Views': string;
  Commenters: string;
  'Total % of YouTube Commenters': string;
  Subscribers: string;
  'Total % of YouTube Followers': string;
  Share: string;
}

interface RawYouTubeDemographics {
  Category: string;
  Group: string;
  Male: string;
  Female: string;
  All: string;
}

interface RawYouTubeChannelViews {
  Date: string;
  Views: string;
  'Views Change': string;
}

interface RawYouTubeLikes {
  Date: string;
  Data: string;
}

interface RawYouTubeSubscribers {
  Date: string;
  Subscribers: string;
  'Subscribers Change': string;
}

interface RawInstagramGeo {
  Rank: string;
  Country: string;
  Followers: string;
  'Total % of Instagram Followers': string;
  Likers: string;
  'Total % of Instagram Likers': string;
  Share: string;
}

interface RawInstagramCity {
  City: string;
  Country: string;
  'Instagram Followers': string;
  'Instagram Likers': string;
  Affinity: string;
}

interface RawInstagramDemographics {
  Category: string;
  Group: string;
  Male: string;
  Female: string;
  All: string;
}

interface RawInstagramFollowers {
  Date: string;
  Followers: string;
}

interface RawInstagramEngagement {
  Date: string;
  Likes?: string;
  Comments?: string;
}

const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toISOString().split('T')[0];
};

const parseNumber = (val: string): number => {
  if (!val) return 0;
  return parseInt(val.replace(/,/g, ''), 10) || 0;
};

export const fetchTotalStreams = async (): Promise<StreamRecord[]> => {
  const data = await parseCSV<RawTotalStream>('/data/Streams/Total Spotify Streams.csv');
  return data.map((row) => ({
    date: row.Date,
    streams: parseNumber(row.streams),
    change: parseNumber(row.stream_change),
  }));
};

export const fetchFollowers = async (): Promise<FollowerRecord[]> => {
  const data = await parseCSV<RawFollowerRecord>('/data/Spotify Followers/Spotify Followers.csv');
  return data.map((row) => ({
    date: formatDate(row.Date),
    followers: parseNumber(row.Followers),
    change: parseNumber(row['Followers Change']),
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const fetchPlaylistData = async (): Promise<PlaylistRecord[]> => {
  const data = await parseCSV<RawPlaylistRecord>('/data/Spotify Playlists/Spotify Playlist Breakdown.csv');
  return data.map((row) => ({
    date: formatDate(row.Date),
    editorialCount: parseNumber(row['Editorial Playlist Count']),
    nonEditorialCount: parseNumber(row['Non-Editorial Playlist Count']),
    editorialReach: parseNumber(row['Editorial Playlist Reach']),
    nonEditorialReach: parseNumber(row['Non-Editorial Playlist Total Reach']),
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const fetchTrackPlaylistStats = async (): Promise<TrackPlaylistStat[]> => {
  const tracks = [
    { name: 'HBD', file: 'HBD Spotify Playlists.csv' },
    { name: 'Scattered Bodies', file: 'Scattered Bodies Spotify Playlists.csv' },
    { name: 'Too Late', file: 'Too Late Spotify Playlists.csv' },
  ];

  const promises = tracks.map(async (t) => {
    const data = await parseCSV<RawTrackPlaylistRecord>(`/data/Spotify Playlists/${t.file}`);
    const sorted = data.sort((a, b) => new Date(a.Date).getTime() - new Date(b.Date).getTime());
    const last = sorted[sorted.length - 1];
    
    return {
      name: t.name,
      editorialCount: last ? parseNumber(last['Editorial Playlist Count']) : 0,
      nonEditorialCount: last ? parseNumber(last['Non-Editorial Playlist Count']) : 0,
      editorialReach: last ? parseNumber(last['Editorial Playlist Reach']) : 0,
      nonEditorialReach: last ? parseNumber(last['Non-Editorial Playlist Reach']) : 0,
    };
  });

  return Promise.all(promises);
};

export const fetchAudienceBreakdown = async (): Promise<{ topCities: CityAudience[], topCountries: CountryAudience[] }> => {
  const data = await parseCSV<RawAudienceRecord>('/data/Spotify Audience/Cities Breakdown.csv');
  const records = data.map(row => ({
    city: row.City,
    country: row.Country,
    listeners: parseNumber(row['Spotify Monthly Listeners'])
  }));

  // Top 5 Cities
  const topCities = [...records].sort((a, b) => b.listeners - a.listeners).slice(0, 5);

  // Aggregated Countries
  const countryMap = new Map<string, number>();
  records.forEach(r => {
    const current = countryMap.get(r.country) || 0;
    countryMap.set(r.country, current + r.listeners);
  });

  const topCountries = Array.from(countryMap.entries())
    .map(([country, listeners]) => ({ country, listeners }))
    .sort((a, b) => b.listeners - a.listeners)
    .slice(0, 5);

  return { topCities, topCountries };
};

export const fetchTrendMetrics = async (): Promise<TrendMetrics> => {
  const data = await parseCSV<RawMonthlyListeners>('/data/Spotify Audience/Spotify Monthly Listeners.csv');
  const listeners = data
    .map(row => parseNumber(row['Monthly Listeners']))
    .filter(val => val > 0);

  if (listeners.length === 0) {
    return {
      currentListeners: 0,
      mean: 0,
      standardDeviation: 0,
      volatility: 0,
      status: 'Weak',
    };
  }

  const currentListeners = listeners[listeners.length - 1];
  
  // Calculate Mean
  const sum = listeners.reduce((a, b) => a + b, 0);
  const mean = sum / listeners.length;

  // Calculate Variance and StdDev
  const variance = listeners.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / listeners.length;
  const stdDev = Math.sqrt(variance);

  // Coefficient of Variation (Volatility)
  const cv = mean === 0 ? 0 : stdDev / mean;
  const volatility = cv * 100;

  // Determine Status
  let status: 'Strong' | 'Moderate' | 'Weak' = 'Weak';
  if (volatility < 20) {
    status = 'Strong';
  } else if (volatility < 40) {
    status = 'Moderate';
  }

  return {
    currentListeners,
    mean,
    standardDeviation: stdDev,
    volatility,
    status
  };
};

export const fetchMonthlyListenersHistory = async (): Promise<ListenerHistoryRecord[]> => {
  const data = await parseCSV<RawMonthlyListeners>('/data/Spotify Audience/Spotify Monthly Listeners.csv');
  return data.map(row => ({
    date: formatDate(row.Date),
    listeners: parseNumber(row['Monthly Listeners'])
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const fetchAppleMusicPlaces = async (): Promise<AppleMusicPlace[]> => {
  const data = await parseCSV<RawApplePlace>('/data/Apple Music/Apple Music Places.csv');
  return data.map(row => ({
    country: row['Countries or regions'],
    plays: parseNumber(row.PLAYS),
    avgDailyListeners: parseNumber(row['Avg. Daily Listeners']),
    radioSpins: parseNumber(row['Radio Spins']),
    shazams: parseNumber(row['SHAZAM COUNT']),
  })).filter(p => p.plays > 0); // Only places with plays
};

export const fetchAppleMusicStreams = async (): Promise<AppleMusicTrackStream[]> => {
  const data = await parseCSV<RawAppleStream>('/data/Apple Music/Apple Music Streams.csv');
  return data.map(row => ({
    song: row.Song,
    plays: parseNumber(row.Plays),
    avgDailyListeners: parseNumber(row['Avg. Daily Listeners']),
    shazamCount: parseNumber(row['Shazam Count']),
    radioSpins: parseNumber(row['Radio Spins']),
    purchases: parseNumber(row.Purchases),
  }));
};

export const fetchApplePlaylistHistory = async (): Promise<ApplePlaylistHistoryRecord[]> => {
  const data = await parseCSV<RawApplePlaylistEvolution>('/data/Apple Music/Apple Music Playlist Evolution.csv');
  return data.map(row => ({
    date: formatDate(row.Date),
    playlistCount: parseNumber(row['Playlist Count']),
    editorialPlaylistCount: parseNumber(row['Editorial Playlist Count']),
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const fetchAppleTrackPlaylistCounts = async (): Promise<AppleTrackPlaylistCount[]> => {
  const data = await parseCSV<RawAppleCurrentPlaylist>('/data/Apple Music/Apple Music Playlist- Current Playlists.csv');
  const counts = new Map<string, number>();

  data.forEach(row => {
    const track = row['Track Name'];
    if (track) {
      counts.set(track, (counts.get(track) || 0) + 1);
    }
  });

  return Array.from(counts.entries()).map(([song, count]) => ({
    song,
    count
  }));
};

const parsePercentage = (val: string): number => {
  if (!val) return 0;
  return parseFloat(val.replace('%', ''));
};

export const fetchYouTubeGeoData = async (): Promise<YouTubeGeoData[]> => {
  const data = await parseCSV<RawYouTubeGeo>('/data/YouTube/Youtube Audience and Fanbase- Top Countries.csv');
  return data
    .filter(row => row.Country) // Filter out empty rows
    .map(row => ({
      country: row.Country,
      subscribers: parseNumber(row.Subscribers),
      commenters: parseNumber(row.Commenters),
      share: parsePercentage(row.Share)
    }))
    .sort((a, b) => b.subscribers - a.subscribers);
};

export const fetchYouTubeDemographics = async (type: 'subscribers' | 'comments'): Promise<YouTubeDemographic[]> => {
  const file = type === 'subscribers' 
    ? 'YouTube Audience Demographics - Subscribers.csv' 
    : 'YouTube Audience Demographics - Comments.csv';
  
  const data = await parseCSV<RawYouTubeDemographics>(`/data/YouTube/${file}`);
  
  return data
    .filter(row => row.Category === 'Age') // Only focus on Age groups for now
    .map(row => ({
      ageGroup: row.Group,
      malePercentage: parsePercentage(row.Male),
      femalePercentage: parsePercentage(row.Female)
    }));
};

export const fetchYouTubeViews = async (): Promise<YouTubeViewRecord[]> => {
  const data = await parseCSV<RawYouTubeChannelViews>('/data/YouTube/YouTube Channel Views.csv');
  return data.map(row => ({
    date: formatDate(row.Date),
    views: parseNumber(row.Views),
    change: parseNumber(row['Views Change'])
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const fetchYouTubeSubscribers = async (): Promise<YouTubeSubscriberRecord[]> => {
  const data = await parseCSV<RawYouTubeSubscribers>('/data/YouTube/YouTube Subscribers.csv');
  return data.map(row => ({
    date: formatDate(row.Date),
    subscribers: parseNumber(row.Subscribers),
    change: parseNumber(row['Subscribers Change'])
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const fetchYouTubeLikes = async (): Promise<YouTubeLikeRecord[]> => {
  const data = await parseCSV<RawYouTubeLikes>('/data/YouTube/Youtube Likes.csv');
  return data.map(row => ({
    date: formatDate(row.Date),
    likes: parseNumber(row.Data)
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

// Instagram Fetchers
export const fetchInstagramGeoData = async (): Promise<InstagramGeoData[]> => {
  const data = await parseCSV<RawInstagramGeo>('/data/Instagram/Instagram Audience and Fanbase- Top Countries.csv');
  return data
    .filter(row => row.Country)
    .map(row => ({
      country: row.Country,
      followers: parseNumber(row.Followers),
      likers: parseNumber(row.Likers),
      share: parsePercentage(row.Share)
    }))
    .sort((a, b) => b.followers - a.followers);
};

export const fetchInstagramCityData = async (): Promise<InstagramCityData[]> => {
  const data = await parseCSV<RawInstagramCity>('/data/Instagram/Instagram cities audience.csv');
  return data
    .filter(row => row.City)
    .map(row => {
      const followers = parseNumber(row['Instagram Followers']);
      const likers = parseNumber(row['Instagram Likers']);
      const affinity = parseFloat(row.Affinity || '0');
      
      // Fan Score = (Followers * 0.5) + (Likers * 2) + (Affinity * 10)
      const fanScore = (followers * 0.5) + (likers * 2) + (affinity * 10);

      return {
        city: row.City,
        country: row.Country,
        followers,
        likers,
        affinity,
        fanScore
      };
    })
    .sort((a, b) => b.fanScore - a.fanScore) // Sort by Fan Score instead of followers
    .slice(0, 10); // Top 10 cities
};

export const fetchInstagramDemographics = async (type: 'followers' | 'likes'): Promise<InstagramDemographic[]> => {
  const file = type === 'followers' 
    ? 'Instagram Audience Demographics - Followers.csv' 
    : 'Instagram Audience Demographics - Likes.csv';
  
  const data = await parseCSV<RawInstagramDemographics>(`/data/Instagram/${file}`);
  
  return data
    .filter(row => row.Category === 'Age')
    .map(row => ({
      ageGroup: row.Group,
      malePercentage: parsePercentage(row.Male),
      femalePercentage: parsePercentage(row.Female)
    }));
};

export const fetchInstagramGrowth = async (): Promise<InstagramGrowthRecord[]> => {
  const data = await parseCSV<RawInstagramFollowers>('/data/Instagram/Instagram Followers Trends.csv');
  return data.map(row => ({
    date: formatDate(row.Date),
    followers: parseNumber(row.Followers)
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const fetchInstagramEngagement = async (type: 'likes' | 'comments'): Promise<InstagramEngagementRecord[]> => {
  const file = type === 'likes' 
    ? 'Instagram avg_likes Trends.csv' 
    : 'Instagram avg_comments Trends.csv';
    
  const data = await parseCSV<RawInstagramEngagement>(`/data/Instagram/${file}`);
  
  return data.map(row => ({
    date: formatDate(row.Date),
    count: parseNumber(type === 'likes' ? row.Likes || '' : row.Comments || '')
  })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

const fetchTrackFile = async (trackName: string, fileName: string): Promise<TrackData> => {
  const data = await parseCSV<RawTrackStream>(`/data/Streams/${fileName}`);
  const records = data.map((row) => {
    return {
      date: formatDate(row.Date),
      streams: parseNumber(row['Spotify Streams']),
      change: parseNumber(row.Change), 
    };
  });

  records.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  for (let i = 0; i < records.length; i++) {
    if (i === 0) {
      records[i].change = records[i].streams; 
    } else {
      records[i].change = records[i].streams - records[i-1].streams;
    }
  }

  return {
    name: trackName,
    data: records,
  };
};

export const fetchAllTracks = async (): Promise<TrackData[]> => {
  const tracks = [
    { name: 'HBD', file: 'HBD Spotify Streams.csv' },
    { name: 'Scattered Bodies', file: 'Scattered Bodies Spotify Streams.csv' },
    { name: 'Too Late', file: 'Too Late Spotify Streams.csv' },
  ];

  const promises = tracks.map(t => fetchTrackFile(t.name, t.file));
  return Promise.all(promises);
};
