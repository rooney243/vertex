import React from 'react'
import StatCard from './StatCard/StatCard'
import Charts from './Charts/Charts'
import RecentActivity from './RecentActivity/RecentActivity'


interface dataType{
  cardProfile:{
   growthPercentage:number
    totalSales:number
    toalPlatformEarnings:number
    salesNumber:number
    totalStudents:number
    studentCountMonth:number
    activeCoursesCount:number
    pendingCoursesCount:number
    teacherCount:number
    pendingUpgradedToTeacher:number
  }
  enrollmentChart:{
    month:string
    students: number
  }[]
  activityLog:{
    name:string
    timeAgo: string
    action:string
    details:string
    itemType:string
    itemId:string
    adminId:string
    id:string  
  }[]

}
const Dashboard = ({data}:{data:dataType}) => {
  
  return (
    <div className='p-6 flex flex-col gap-20'>
        <StatCard cardProfile={data?.cardProfile}/>
        <Charts monthCounts={data?.enrollmentChart} />
          <RecentActivity activityLog={data?.activityLog} />

    </div>
  )
}

export default Dashboard