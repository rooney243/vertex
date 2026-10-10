import React from 'react'
import Chart from './Chart'
import { SelectPeriod } from './SelectPeriod'
import { getChartLearning } from '@/actions/student/overview/get-chart-learning'

const LearningChart = async ({ period }:{period: "week" | "month" | "year"}) => {
  const data = await getChartLearning(period)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Learning Activity</h2>
          <p className="text-sm text-muted-foreground">
            Track your completed lessons over time
          </p>
        </div>

        <SelectPeriod />
      </div>

      <Chart data={data} />
    </div>
  )
}

export default LearningChart