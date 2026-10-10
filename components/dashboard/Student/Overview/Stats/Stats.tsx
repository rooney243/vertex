import React from 'react'
import {
  BookOpen,
  Clock3,
  CheckCircle,
  Award,
} from 'lucide-react'

import StatsCard from './StatsCard'
import { getStatsCards } from '@/actions/student/overview/get-stats-cards'

const Stats = async() => {
    const statsCards=await getStatsCards()
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Enrolled"
        value={statsCards?.enrolledCount}
        icon={BookOpen}
      />

      <StatsCard
        title="In Progress"
        value={statsCards?.inProgressCount}
        icon={Clock3}
      />

      <StatsCard
        title="Completed"
        value={statsCards?.completedCount}
        icon={CheckCircle}
      />

      <StatsCard
        title="Certificates"
        value={statsCards?.certificate}
        icon={Award}
      />
    </div>
  )
}

export default Stats