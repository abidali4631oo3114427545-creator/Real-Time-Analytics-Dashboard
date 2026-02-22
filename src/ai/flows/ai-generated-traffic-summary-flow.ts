'use server';
/**
 * @fileOverview This file provides an AI-generated daily summary of website traffic.
 *
 * - aiGeneratedTrafficSummary - A function that generates a daily traffic summary.
 * - AIGeneratedTrafficSummaryInput - The input type for the aiGeneratedTrafficSummary function.
 * - AIGeneratedTrafficSummaryOutput - The return type for the aiGeneratedTrafficSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIGeneratedTrafficSummaryInputSchema = z.object({
  date: z.string().describe('The date for which the summary is requested (e.g., "2023-10-27").'),
  activeUsersCount: z.number().describe('The number of active users in the last 5 minutes for the summarized period.'),
  sourceMediumData: z
    .array(
      z.object({
        source: z.string().describe('The traffic source (e.g., "google", "facebook").'),
        medium: z.string().describe('The traffic medium (e.g., "organic", "cpc").'),
        count: z.number().describe('The number of users from this source/medium combination.'),
      })
    )
    .describe('An array of traffic source and medium data with user counts.'),
  geoDistributionData: z
    .array(
      z.object({
        country: z.string().describe('The country name (e.g., "United States", "India").'),
        count: z.number().describe('The number of users from this country.'),
      })
    )
    .describe('An array of geographical distribution data with user counts by country.'),
});
export type AIGeneratedTrafficSummaryInput = z.infer<typeof AIGeneratedTrafficSummaryInputSchema>;

const AIGeneratedTrafficSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A comprehensive, AI-generated summary of website traffic for the given date, highlighting key trends in active users, top sources/mediums, and geographical distribution.'
    ),
});
export type AIGeneratedTrafficSummaryOutput = z.infer<typeof AIGeneratedTrafficSummaryOutputSchema>;

export async function aiGeneratedTrafficSummary(
  input: AIGeneratedTrafficSummaryInput
): Promise<AIGeneratedTrafficSummaryOutput> {
  return aiGeneratedTrafficSummaryFlow(input);
}

const trafficSummaryPrompt = ai.definePrompt({
  name: 'trafficSummaryPrompt',
  input: {schema: AIGeneratedTrafficSummaryInputSchema},
  output: {schema: AIGeneratedTrafficSummaryOutputSchema},
  prompt: `Generate a daily summary of website traffic for {{date}}. Highlight key trends in active users, top sources/mediums, and geographical distribution.

Here's the data:

Active Users (last 5 minutes): {{activeUsersCount}}

Top Sources/Mediums:
{{#if sourceMediumData}}
  {{#each sourceMediumData}}
    - {{this.source}} / {{this.medium}}: {{this.count}} users
  {{/each}}
{{else}}
  No source/medium data available.
{{/if}}

Geographical Distribution:
{{#if geoDistributionData}}
  {{#each geoDistributionData}}
    - {{this.country}}: {{this.count}} users
  {{/each}}
{{else}}
  No geographical distribution data available.
{{/if}}

Based on the above data, provide a concise summary that includes:
1. Overall active user performance (e.g., if it's high, low, or stable).
2. The most significant traffic sources and mediums and any noticeable patterns.
3. The primary geographical regions driving traffic and any interesting observations.`,
});

const aiGeneratedTrafficSummaryFlow = ai.defineFlow(
  {
    name: 'aiGeneratedTrafficSummaryFlow',
    inputSchema: AIGeneratedTrafficSummaryInputSchema,
    outputSchema: AIGeneratedTrafficSummaryOutputSchema,
  },
  async input => {
    const {output} = await trafficSummaryPrompt(input);
    if (!output) {
      throw new Error('Failed to generate traffic summary.');
    }
    return output;
  }
);
