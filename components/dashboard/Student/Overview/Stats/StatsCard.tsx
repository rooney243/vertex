import React from 'react'
import { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: number
  icon: LucideIcon
}

const StatsCard = ({ title, value, icon: Icon }: StatsCardProps) => {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold">{value}</h3>
        </div>

        <div className="rounded-lg bg-muted p-3">
          <Icon className="size-5 text-muted-foreground" />
        </div>
      </div>
    </div>
  )
}

export default StatsCard