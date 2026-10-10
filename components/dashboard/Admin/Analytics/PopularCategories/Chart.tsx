'use client'

import { getPopularCategories } from '@/actions/admin/Analytics/getPopularCategories'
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

type CategoryData = {
  id: string
  title: string
  totalCourses: number
}

const SimpleBarChart = () => {
  const [data, setData] = useState<CategoryData[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const categories = await getPopularCategories()
      setData(categories)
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
  dataKey="totalCourses"
  fill="#151"
  barSize={50}
  radius={[10, 10, 0, 0]}
/>
      </BarChart>
    </ResponsiveContainer>
  )
}

export default SimpleBarChart