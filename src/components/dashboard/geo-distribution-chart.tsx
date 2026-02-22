'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { GeoData } from '@/lib/mock-data'

type GeoDistributionChartProps = {
  data: GeoData[];
};

export function GeoDistributionChart({ data }: GeoDistributionChartProps) {
  const chartData = data.slice(0, 7).reverse(); // Show top 7

  return (
    <Card>
      <CardHeader>
        <CardTitle>Geographic Distribution</CardTitle>
        <CardDescription>Top countries by user traffic.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[400px] w-full">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
          >
            <XAxis type="number" hide />
            <YAxis
              dataKey="country"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              width={100}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              content={<ChartTooltipContent />}
            />
            <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
