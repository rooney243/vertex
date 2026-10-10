"use client"

import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { NotificationItem } from "./NotificationItem"


interface NotificationBellPropsType{
  notifications:{
    id:string
    readAt:Date |null
    title:string
    link:string
    message:string

  }[]
}
export function NotificationBell({ notifications }:NotificationBellPropsType) {
  


  
  const unreadCount = notifications.filter((n) => !n.readAt).length

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />

          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-80 p-2" align="end">
        <div className="text-sm font-medium px-2 py-1">
          Notifications
        </div>

        <div className="max-h-80 overflow-y-auto space-y-2 mt-2">
          {notifications.length === 0 && (
            <p className="text-sm text-muted-foreground px-2 py-4">
              No notifications
            </p>
          )}

          {notifications.map((n) => (
            <NotificationItem key={n.id} notification={n} />
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}