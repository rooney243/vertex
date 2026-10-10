import Overview from '@/components/dashboard/Student/Overview/Overview'
import React from 'react'

const page = async({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: "month" | "week" | "year"  }>
}) => {


  const searchParam=await searchParams




  return (
<Overview period={searchParam.period} />
)
}

export default page