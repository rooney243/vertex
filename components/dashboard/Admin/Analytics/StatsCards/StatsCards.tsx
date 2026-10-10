import { getStatsCards } from '@/actions/admin/Analytics/getStatsCards'
import React from 'react'
import TotalCard from './TotalCard'
import { BookOpen } from 'lucide-react'
import { ShoppingCart } from 'lucide-react'
import { DollarSign } from 'lucide-react'
import { Users } from 'lucide-react'

const StatsCards = async() => {

    const stats=await getStatsCards()


  return (
<div className='flex justify-around'>
  <TotalCard title='Total Users' number={stats?.totalUsers} icon={<Users className='w-6 h-6 text-blue-500'/>}/>
  <TotalCard title='Total Courses' number={stats?.totalCourses} icon={<BookOpen className='w-6 h-6 text-green-500'/>}/>
  <TotalCard title='Total Orders' number={stats?.totalPurchases} icon={<ShoppingCart className='w-6 h-6 text-yellow-500'/>}/>
  <TotalCard title='Total Revenue' number={stats?.totalRevenue} icon={<DollarSign className='w-6 h-6 text-red-500'/>}/>
</div>
)
}

export default StatsCards