'use client'
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Code,
  LogOut,
} from "lucide-react"
import { usePathname } from "next/navigation"
import { Logo } from "@/components/icons/logo"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

export function AppSidebar() {
  const pathname = usePathname()
  const isActive = (path: string) => pathname === path

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="size-8 text-primary" />
          <span className="text-lg font-semibold">AnalyticaLive</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/dashboard")}
              tooltip="Dashboard"
            >
              <Link href="/dashboard">
                <LayoutDashboard />
                Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={isActive("/dashboard/tracking")}
              tooltip="Tracking Script"
            >
              <Link href="/dashboard/tracking">
                <Code />
                Tracking Script
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarGroup>
          <div className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarImage src="https://picsum.photos/seed/avatar/40/40" alt="User Avatar" data-ai-hint="avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
                <span className="font-medium truncate">User</span>
                <span className="text-xs text-muted-foreground truncate">user@email.com</span>
            </div>
             <SidebarMenuButton size="icon" variant="ghost" className="ml-auto !size-8" tooltip="Log out">
              <LogOut />
            </SidebarMenuButton>
          </div>
        </SidebarGroup>
      </SidebarFooter>
    </>
  )
}
