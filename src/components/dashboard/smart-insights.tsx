'use client'

import { useState, useEffect } from 'react';
import { AlertCircle, BotMessageSquare, Sparkles } from "lucide-react";

import type { AiAnomalyDetectionAndExplanationOutput } from '@/ai/flows/ai-anomaly-detection-and-explanation-flow';
import { aiAnomalyDetectionAndExplanation } from '@/ai/flows/ai-anomaly-detection-and-explanation-flow';
import type { AIGeneratedTrafficSummaryOutput } from '@/ai/flows/ai-generated-traffic-summary-flow';
import { aiGeneratedTrafficSummary } from '@/ai/flows/ai-generated-traffic-summary-flow';
import type { BaselineData } from '@/lib/mock-data';
import type { TrafficData } from '@/lib/types';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';

type SmartInsightsProps = {
  currentData: TrafficData;
  baselineData: BaselineData;
};

export function SmartInsights({ currentData, baselineData }: SmartInsightsProps) {
  const [insight, setInsight] = useState<AiAnomalyDetectionAndExplanationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchInsights = async () => {
      setIsLoading(true);
      try {
        const sourceMediumCounts = currentData.sourceMedium.map(d => ({ ...d }));
        const countryCounts = currentData.geo.map(d => ({ country: d.country, count: d.count }));

        const input = {
          currentData: {
            activeUsers: currentData.activeUsers,
            sourceMediumCounts,
            countryCounts,
          },
          baselineData: {
            activeUsersAverage: baselineData.activeUsers,
            activeUsersStdDev: baselineData.activeUsersStdDev,
            sourceMediumAverages: baselineData.sourceMedium.map(d => ({ source: d.source, medium: d.medium, averageCount: d.count })),
            countryAverages: baselineData.geo.map(d => ({ country: d.country, averageCount: d.count })),
          },
        };
        const result = await aiAnomalyDetectionAndExplanation(input);
        setInsight(result);
      } catch (error) {
        console.error("Error fetching AI insights:", error);
        toast({
          variant: "destructive",
          title: "AI Insight Error",
          description: "Could not fetch anomaly detection insights.",
        })
      } finally {
        setIsLoading(false);
      }
    };

    if (currentData && baselineData) {
      fetchInsights();
    }
  }, [currentData, baselineData, toast]);

  const handleGenerateSummary = async () => {
    setIsSummaryLoading(true);
    try {
        const summaryInput = {
            date: new Date().toISOString().split('T')[0],
            activeUsersCount: currentData.activeUsers,
            sourceMediumData: currentData.sourceMedium,
            geoDistributionData: currentData.geo,
        };
        const result: AIGeneratedTrafficSummaryOutput = await aiGeneratedTrafficSummary(summaryInput);

        toast({
            title: "Daily Traffic Summary",
            description: result.summary,
            duration: 15000,
        });

    } catch (error) {
        console.error("Error generating summary:", error);
        toast({
          variant: "destructive",
          title: "AI Summary Error",
          description: "Could not generate traffic summary.",
        })
    } finally {
        setIsSummaryLoading(false);
    }
  };


  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
        </div>
      );
    }
    if (!insight) return <p className="text-sm text-muted-foreground">No insights available.</p>;

    if (insight.isAnomalyDetected) {
      return (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{insight.anomalyDescription || 'Anomaly Detected!'}</AlertTitle>
          <AlertDescription>{insight.aiExplanation}</AlertDescription>
        </Alert>
      );
    }

    return (
        <div className="flex items-start gap-3">
          <BotMessageSquare className="size-5 text-muted-foreground flex-shrink-0 mt-1" />
          <p className="text-sm text-muted-foreground">{insight.aiExplanation}</p>
        </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div className="space-y-1.5">
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Smart Insights
                </CardTitle>
                <CardDescription>AI-powered traffic analysis</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={handleGenerateSummary} disabled={isSummaryLoading}>
                {isSummaryLoading ? 'Generating...' : 'Get Summary'}
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
