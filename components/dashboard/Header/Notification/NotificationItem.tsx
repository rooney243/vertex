'use client'

import Link from "next/link"
import { cn } from "@/lib/utils"
import { markNotificationAsRead } from "@/actions/notification/mark-notification-as-read"

interface NotificationItemPropsType{
notification:{
  readAt:Date | null
  id:string
  title:string
  link:string
  message:string
}
}
export function NotificationItem({ notification }:NotificationItemPropsType) {
  return (
    <Link
      href={notification.link || "#"}
      onClick={() => {
        if (!notification.readAt) {
          markNotificationAsRead(notification.id)
        }
      }}
    >
      <div
        className={cn(
          "p-2 rounded-md hover:bg-muted cursor-pointer",
          !notification.readAt && "bg-muted/50"
        )}
      >
        <p className="text-sm font-medium">
          {notification.title}
        </p>

        <p className="text-xs text-muted-foreground">
          {notification.message}
        </p>
      </div>
    </Link>
  )
}