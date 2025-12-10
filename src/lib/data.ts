import Papa from 'papaparse';
import type { StreamRecord, TrackData, FollowerRecord, PlaylistRecord, TrackPlaylistStat, CityAudience, CountryAudience, TrendMetrics, ListenerHistoryRecord } from '../types';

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
