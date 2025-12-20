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

export interface AppleMusicPlace {
  country: string;
  plays: number;
  avgDailyListeners: number;
  radioSpins: number;
  shazams: number;
}

export interface AppleMusicTrackStream {
  song: string;
  plays: number;
  avgDailyListeners: number;
  shazamCount: number;
  radioSpins: number;
  purchases: number;
}

export interface ApplePlaylistHistoryRecord {
  date: string;
  playlistCount: number;
  editorialPlaylistCount: number;
}

export interface AppleTrackPlaylistCount {
  song: string;
  count: number;
}

// YouTube Types
export interface YouTubeDemographic {
  ageGroup: string;
  malePercentage: number;
  femalePercentage: number;
}

export interface YouTubeGeoData {
  country: string;
  subscribers: number;
  commenters: number;
  share: number;
}

export interface YouTubeViewRecord {
  date: string;
  views: number;
  change: number;
}

export interface YouTubeSubscriberRecord {
  date: string;
  subscribers: number;
  change: number;
}

export interface YouTubeLikeRecord {
  date: string;
  likes: number;
}

// Instagram Types
export interface InstagramGeoData {
  country: string;
  followers: number;
  likers: number;
  share: number;
}

export interface InstagramCityData {
  city: string;
  country: string;
  followers: number;
  likers: number;
  affinity: number;
  fanScore: number;
}

export interface InstagramDemographic {
  ageGroup: string;
  malePercentage: number;
  femalePercentage: number;
}

export interface InstagramGrowthRecord {
  date: string;
  followers: number;
}

export interface InstagramEngagementRecord {
  date: string;
  count: number;
}
