'use client'
import React from 'react'
import { Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'

interface dataType{
data:{
    month:string
    students: number
  }[]
}
  
const EnrollmentChart = ({data}:dataType) => {
  return (
    <div className='flex justify-center my-2'>



 <LineChart
      style={{ width: '90%', maxHeight: '200px', aspectRatio: 1.618 }}
      responsive
      data={data}
    >
          <XAxis dataKey="month" />
    <YAxis axisLine={false} tickLine={false} />
    <Tooltip />

      <Line
        type="monotone"
        dataKey="students"
        stroke="var(--color-chart-1)"
        strokeWidth={2}
        dot={{
          fill: 'var(--color-surface-base)',
        }}
        activeDot={{
          stroke: 'var(--color-surface-base)',
        }}
      />
    </LineChart>

    </div>
  )
}

export default EnrollmentChart