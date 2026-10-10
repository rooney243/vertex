import React from 'react'
import { LucideIcon } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

interface ActivityItemProps {
  icon: LucideIcon
  title: string
  description: string
  time: string
}

const ActivityItem = ({
  icon: Icon,
  title,
  description,
  time,
}: ActivityItemProps) => {
  return (
    <>
      <div className="flex items-center gap-4 py-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
          <Icon className="size-5" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            {title}
          </p>

          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        </div>

        <span className="shrink-0 text-xs text-muted-foreground">
          {time}
        </span>
      </div>

      <Separator />
    </>
  )
}

export default ActivityItem