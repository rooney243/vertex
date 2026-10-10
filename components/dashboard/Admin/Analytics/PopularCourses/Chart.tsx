'use client'

import  {getPopularCourses} from '@/actions/admin/Analytics/getPopularCourses'
import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// type CategoryData = {
//   id: string
//   title: string
//   totalCourses: number
// }


interface coursesType {
        id: string
        title: string
        totalEnrollmentCount: number
      }


const SimpleBarChart = () => {
  const [data, setData] = useState<coursesType[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const courses = await getPopularCourses()

      
      setData(courses)
    }

    fetchData()
  }, [])

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid />

        <XAxis dataKey="title" />

        <YAxis />

        <Tooltip />

       <Bar
  dataKey="totalEnrollmentCount"
fill="#6366F1"
  barSize={50}
  radius={[10, 10, 0, 0]}
/>
      </BarChart>
    </ResponsiveContainer>
  )
}

export default SimpleBarChart