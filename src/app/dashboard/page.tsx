'use client'

import { useState, useEffect, useRef } from 'react';
import type { TrafficData, BaselineData } from '@/lib/mock-data';
import { generateTrafficData, getBaselineData } from '@/lib/mock-data';
import { ActiveUsersCard } from '@/components/dashboard/active-users-card';
import { SmartInsights } from '@/components/dashboard/smart-insights';
import { SourceMediumTable } from '@/components/dashboard/source-medium-table';
import { GeoDistributionChart } from '@/components/dashboard/geo-distribution-chart';
import { DashboardSkeleton } from '@/components/dashboard/dashboard-skeleton';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function DashboardPage() {
  const [trafficData, setTrafficData] = useState<TrafficData | null>(null);
  const [baselineData, setBaselineData] = useState<BaselineData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const initialData = generateTrafficData();
    setTrafficData(initialData);
    const baseline = getBaselineData();
    setBaselineData(baseline);
    setIsLoading(false);

    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setTrafficData(generateTrafficData());
    }, 8000); // Update every 8 seconds

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  if (isLoading || !trafficData || !baselineData) {
    return <DashboardSkeleton />;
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
            <SmartInsights currentData={trafficData} baselineData={baselineData} />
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
