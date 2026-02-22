import { Skeleton } from "@/components/ui/skeleton"
import { SidebarTrigger } from "../ui/sidebar"

export function DashboardSkeleton() {
  return (
    <div className="flex h-full flex-col">
       <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <SidebarTrigger className="md:hidden" />
        <Skeleton className="h-6 w-36" />
      </header>
      <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-1">
                <Skeleton className="h-[110px] w-full" />
            </div>
            <div className="md:col-span-2 lg:col-span-2">
                <Skeleton className="h-[142px] w-full" />
            </div>
            <div className="md:col-span-2 lg:col-span-2">
                <Skeleton className="h-[490px] w-full" />
            </div>
            <div className="md:col-span-2 lg:col-span-1">
                <Skeleton className="h-[490px] w-full" />
            </div>
        </div>
      </main>
    </div>
  )
}
