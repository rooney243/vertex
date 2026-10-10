import React from 'react'
import TotalCard from './TotalCard'
import {  CircleCheck, Clock3, CreditCard } from 'lucide-react'
import { DollarSign } from 'lucide-react'
import { getStatsCards } from '@/actions/admin/payments/get-stats-cards'

const StatsCards = async() => {

    const stats=await getStatsCards()


  return (
<div className='flex justify-around'>
<TotalCard
  title="Total Payments"
  number={stats?.totalPayment}
  icon={<CreditCard className="w-6 h-6 text-blue-500" />}
/>

<TotalCard
  title="Pending Payments"
  number={stats?.totalPendingPayments}
  icon={<Clock3 className="w-6 h-6 text-orange-500" />}
/>

<TotalCard
  title="Total Revenue"
  number={stats?.totalRevenue}
  icon={<DollarSign className="w-6 h-6 text-green-500" />}
/>

<TotalCard
  title="Successful Payments"
  number={stats?.totalSuccesedPayments}
  icon={<CircleCheck className="w-6 h-6 text-green-500" />}
/></div>
)
}

export default StatsCards