'use client'

import { useState, useMemo } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { SourceMedium } from '@/lib/mock-data'
import { ArrowUpDown } from 'lucide-react'
import { Button } from '../ui/button'

type SourceMediumTableProps = {
  data: SourceMedium[];
};

type SortConfig = {
  key: keyof SourceMedium;
  direction: 'ascending' | 'descending';
};

export function SourceMediumTable({ data }: SourceMediumTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'count', direction: 'descending' });

  const sortedData = useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const requestSort = (key: keyof SourceMedium) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const getSortIndicator = (key: keyof SourceMedium) => {
    if (sortConfig.key !== key) {
        return <ArrowUpDown className="ml-2 h-4 w-4" />;
    }
    if (sortConfig.direction === 'descending') {
        return <ArrowUpDown className="ml-2 h-4 w-4" />; // Could use ArrowDown, but this is fine
    }
    return <ArrowUpDown className="ml-2 h-4 w-4" />; // Could use ArrowUp
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle>Source / Medium</CardTitle>
        <CardDescription>Top traffic channels for your website.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative overflow-auto max-h-[400px]">
          <Table>
            <TableHeader className="sticky top-0 bg-card">
              <TableRow>
                <TableHead>Source</TableHead>
                <TableHead>Medium</TableHead>
                <TableHead className="text-right">
                  <Button variant="ghost" onClick={() => requestSort('count')}>
                    Users
                    {getSortIndicator('count')}
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.map((item, index) => (
                <TableRow key={`${item.source}-${item.medium}-${index}`}>
                  <TableCell className="font-medium">{item.source}</TableCell>
                  <TableCell>{item.medium}</TableCell>
                  <TableCell className="text-right">{item.count.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
