import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import Link from 'next/link'
import React from 'react'


interface  propType{
activityLog:{
    name:string
    timeAgo: string
    action:string
    details:string
    itemType:string
    itemId:string
    adminId:string
    id:string  
  }[]}
const RecentActivity = ({ activityLog }:propType) => {
  return (
    <Card className=" h-75 flex flex-col">
      {/* Header - ثابت */}
      <CardHeader className="shrink-0">
        <CardTitle>Recent Activity</CardTitle>

        <CardAction>
          <Button variant="link" asChild>
            <Link href="/activity">
              View All
            </Link>
          </Button>
        </CardAction>
      </CardHeader>

      {/* Content - الـ scroll هون فقط */}
      <CardContent className="flex-1 min-h-0 overflow-y-auto">
        {activityLog?.length > 0 ? (
          <div className="divide-y">
            {activityLog.map((i, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4 py-3"
              >
                {/* Activity */}
                <div className="flex items-center gap-3 min-w-0">
                  {/* Avatar */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted">
                    <span className="text-sm font-semibold text-muted-foreground">
                      {i?.name?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">
                      <Link
                        href={`/profile/${i?.adminId}`}
                        className="font-medium text-foreground hover:underline"
                      >
                        {i?.name}
                      </Link>

                      <span className="mx-1">
                        {i?.action?.toLowerCase()}
                      </span>

                      <span className="font-medium text-foreground">
                        {i?.itemType}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Time */}
                <span className="shrink-0 text-xs text-muted-foreground">
                  {i?.timeAgo}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No activity logs yet
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default RecentActivity