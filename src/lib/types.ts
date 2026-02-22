import type { Timestamp } from 'firebase/firestore';

export type SourceMedium = { source: string; medium: string; count: number };
export type GeoData = { country: string; count: number; code: string };
export type TrafficData = {
  activeUsers: number;
  sourceMedium: SourceMedium[];
  geo: GeoData[];
};

export interface WebsiteEvent {
  id?: string;
  websiteId: string;
  sessionId: string;
  timestamp: Timestamp;
  eventType: 'page_view' | 'session_start' | 'heartbeat';
  pagePath: string;
  referrer: string;
  utmSource?: string;
  utmMedium?: string;
  ipAddress?: string;
  countryCode?: string;
  userAgent: string;
}
