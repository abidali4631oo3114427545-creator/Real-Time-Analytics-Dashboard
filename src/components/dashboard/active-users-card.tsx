'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users } from "lucide-react"

type ActiveUsersCardProps = {
  activeUsers: number;
};

export function ActiveUsersCard({ activeUsers }: ActiveUsersCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Active Users</CardTitle>
        <Users className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold transition-all duration-300">
          {activeUsers.toLocaleString()}
        </div>
        <p className="text-xs text-muted-foreground">in the last 5 minutes</p>
      </CardContent>
    </Card>
  )
}
