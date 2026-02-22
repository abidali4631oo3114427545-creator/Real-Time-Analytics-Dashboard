'use server';
/**
 * @fileOverview An AI agent that detects anomalies in real-time traffic data and provides explanations.
 *
 * - aiAnomalyDetectionAndExplanation - A function that handles anomaly detection and explanation.
 * - AiAnomalyDetectionAndExplanationInput - The input type for the aiAnomalyDetectionAndExplanation function.
 * - AiAnomalyDetectionAndExplanationOutput - The return type for the aiAnomalyDetectionAndExplanation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiAnomalyDetectionAndExplanationInputSchema = z.object({
  currentData: z.object({
    activeUsers: z.number().describe('Current number of active users.'),
    sourceMediumCounts: z.array(
      z.object({
        source: z.string().describe('UTM source.'),
        medium: z.string().describe('UTM medium.'),
        count: z.number().describe('Number of users from this source/medium.'),
      })
    ).describe('Current distribution of users by source and medium.'),
    countryCounts: z.array(
      z.object({
        country: z.string().describe('Country name.'),
        count: z.number().describe('Number of users from this country.'),
      })
    ).describe('Current distribution of users by country.'),
  }).describe('The most recent real-time traffic data snapshot.'),
  baselineData: z.object({
    activeUsersAverage: z.number().describe('Average active users over a recent baseline period.'),
    activeUsersStdDev: z.number().describe('Standard deviation of active users over the baseline period. A value of 0 indicates no deviation, so any change can be considered significant.'),
    sourceMediumAverages: z.array(
      z.object({
        source: z.string().describe('UTM source.'),
        medium: z.string().describe('UTM medium.'),
        averageCount: z.number().describe('Average number of users from this source/medium over baseline.'),
      })
    ).describe('Baseline average distribution of users by source and medium.'),
    countryAverages: z.array(
      z.object({
        country: z.string().describe('Country name.'),
        averageCount: z.number().describe('Average number of users from this country over baseline.'),
      })
    ).describe('Baseline average distribution of users by country.'),
  }).describe('Historical baseline data for comparison.'),
  anomalyThresholdStdDev: z.number().optional().default(2).describe('Number of standard deviations from the mean to consider an anomaly for active users.'),
});
export type AiAnomalyDetectionAndExplanationInput = z.infer<typeof AiAnomalyDetectionAndExplanationInputSchema>;

const AiAnomalyDetectionAndExplanationOutputSchema = z.object({
  isAnomalyDetected: z.boolean().describe('True if a significant anomaly is detected, false otherwise.'),
  anomalyDescription: z.string().optional().describe('A brief description of the detected anomaly, if any. For example: "Significant spike in active users from new social media source.", or "Sudden drop in users from direct traffic."'),
  aiExplanation: z.string().optional().describe('A concise AI-generated explanation for the potential cause of the anomaly (e.g., "A recent marketing campaign on Twitter might be driving the traffic surge from social media."), or a summary of normal traffic if no anomaly was detected.'),
});
export type AiAnomalyDetectionAndExplanationOutput = z.infer<typeof AiAnomalyDetectionAndExplanationOutputSchema>;

export async function aiAnomalyDetectionAndExplanation(input: AiAnomalyDetectionAndExplanationInput): Promise<AiAnomalyDetectionAndExplanationOutput> {
  return aiAnomalyDetectionAndExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'anomalyDetectionAndExplanationPrompt',
  input: { schema: AiAnomalyDetectionAndExplanationInputSchema },
  output: { schema: AiAnomalyDetectionAndExplanationOutputSchema },
  prompt: `You are an expert analytics assistant for AnalyticaLive, specializing in real-time traffic anomaly detection and explanation.
Your task is to analyze current traffic data against a historical baseline and identify any significant anomalies. If an anomaly is detected, provide a concise description and a potential AI-generated explanation for what might be happening. If no anomaly is detected, summarize the current traffic as normal.

Here is the current real-time traffic data:
{{\njson currentData\n}}

Here is the historical baseline data for comparison:
{{\njson baselineData\n}}

Consider an anomaly in active users if the current count is more than {{{{anomalyThresholdStdDev}}}} standard deviations away from the baseline average (activeUsersAverage). If the baseline standard deviation (activeUsersStdDev) is 0 and there is any change in active users, consider it an anomaly.
Also look for significant, unexpected shifts in source/medium or country distributions compared to their averages.

If an anomaly is detected, set 'isAnomalyDetected' to true, provide a brief 'anomalyDescription', and a concise 'aiExplanation'.
If no anomaly is detected, set 'isAnomalyDetected' to false and provide a summary in 'aiExplanation' indicating that traffic is normal.
`,
});

const aiAnomalyDetectionAndExplanationFlow = ai.defineFlow(
  {
    name: 'aiAnomalyDetectionAndExplanationFlow',
    inputSchema: AiAnomalyDetectionAndExplanationInputSchema,
    outputSchema: AiAnomalyDetectionAndExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
