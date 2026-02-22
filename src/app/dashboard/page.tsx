'use client'

import { useState, useEffect, useMemo } from 'react';
import { collection, query, where, Timestamp, orderBy } from 'firebase/firestore';

import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import type { TrafficData, WebsiteEvent, SourceMedium, GeoData } from '@/lib/types';
import { ActiveUsersCard } from '@/components/dashboard/active-users-card';
import { SourceMediumTable } from '@/components/dashboard/source-medium-table';
import { GeoDistributionChart } from '@/components/dashboard/geo-distribution-chart';
import { DashboardSkeleton } from '@/components/dashboard/dashboard-skeleton';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const { firestore } = useFirebase();
  const [trafficData, setTrafficData] = useState<TrafficData | null>(null);

  // This state will refresh our time window every 5 seconds
  const [timeWindow, setTimeWindow] = useState(() => new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeWindow(new Date());
    }, 5000); // Check for new users every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fiveMinutesAgo = useMemo(() => {
    return Timestamp.fromMillis(timeWindow.getTime() - 5 * 60 * 1000);
  }, [timeWindow]);

  const eventsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'websites', 'default-website', 'websiteEvents'),
      where('timestamp', '>=', fiveMinutesAgo),
      orderBy('timestamp', 'desc')
    );
  }, [firestore, fiveMinutesAgo]);

  const { data: events, isLoading: isLoadingEvents } = useCollection<WebsiteEvent>(eventsQuery);

  useEffect(() => {
    if (events) {
      const activeUsers = new Set(events.map(e => e.sessionId)).size;

      const sourceMediumMap = new Map<string, number>();
      events.forEach(event => {
        const source = event.utmSource || 'direct';
        const medium = event.utmMedium || '(none)';
        const key = `${source} / ${medium}`;
        sourceMediumMap.set(key, (sourceMediumMap.get(key) || 0) + 1);
      });

      const sourceMedium: SourceMedium[] = Array.from(sourceMediumMap.entries()).map(([key, count]) => {
        const [source, medium] = key.split(' / ');
        return { source, medium, count };
      }).sort((a, b) => b.count - a.count);

      const geoMap = new Map<string, number>();
      events.forEach(event => {
        if (event.countryCode) {
          geoMap.set(event.countryCode, (geoMap.get(event.countryCode) || 0) + 1);
        }
      });

      const geo: GeoData[] = Array.from(geoMap.entries()).map(([code, count]) => ({
        country: code, // Ideally, we'd map this code to a full name
        code: code,
        count
      })).sort((a, b) => b.count - a.count);

      setTrafficData({
        activeUsers,
        sourceMedium,
        geo,
      });
    }
  }, [events]);

  if (isLoadingEvents && !trafficData) {
    return <DashboardSkeleton />;
  }
  
  if (!trafficData || trafficData.activeUsers === 0) {
     return (
        <div className="flex h-full flex-col">
            <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-2xl font-semibold">Dashboard</h1>
            </header>
            <main className="flex flex-1 items-center justify-center p-4 md:p-8 pt-6">
                <Card className="max-w-lg">
                    <CardHeader>
                        <CardTitle>Waiting for data...</CardTitle>
                        <CardDescription>
                            Once you&apos;ve added the tracking script to your site, real-time data will appear here.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                            No website events have been received in the last 5 minutes. Go to the "Tracking Script" page to get started.
                        </p>
                    </CardContent>
                </Card>
            </main>
        </div>
     )
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-2xl font-semibold">Dashboard</h1>
      </header>
      <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ActiveUsersCard activeUsers={trafficData.activeUsers} />
          </div>
          <div className="md:col-span-2 lg:col-span-2">
            <SourceMediumTable data={trafficData.sourceMedium} />
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <GeoDistributionChart data={trafficData.geo} />
          </div>
        </div>
      </main>
    </div>
  );
}
