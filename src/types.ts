export interface StreamRecord {
  date: string; // ISO date string YYYY-MM-DD
  streams: number;
  change: number;
}

export interface TrackData {
  name: string;
  data: StreamRecord[];
}

export interface FollowerRecord {
  date: string;
  followers: number;
  change: number;
}

export interface PlaylistRecord {
  date: string;
  editorialCount: number;
  nonEditorialCount: number;
  editorialReach: number;
  nonEditorialReach: number;
}

export interface TrackPlaylistStat {
  name: string;
  editorialCount: number;
  nonEditorialCount: number;
  editorialReach: number;
  nonEditorialReach: number;
}

export interface CityAudience {
  city: string;
  country: string;
  listeners: number;
}

export interface CountryAudience {
  country: string;
  listeners: number;
}

export interface TrendMetrics {
  currentListeners: number;
  mean: number;
  standardDeviation: number;
  volatility: number;
  status: 'Strong' | 'Moderate' | 'Weak';
}

export interface ListenerHistoryRecord {
  date: string;
  listeners: number;
}
