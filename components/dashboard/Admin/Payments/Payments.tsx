import React from 'react'
import StatsCards from './StatsCards/StatsCards'
import TablePayments from './TablePayments/TablePayments'


interface data{
    id:string
    userId:string
    studentName:string
    studentEmail: string
    courseName:string
    courseId:string
    paymentAmount:number
    paymentStatus:string
    paymentDate: string
    enrollmentId: string
}


interface paymentsType{
  totalPages:number
  take:number
  limit:number 
   data:data[]
}

const Payments = ({data}:{data:paymentsType})=>{
  return (
    <div className='flex flex-col gap-5 p-5'>
            <StatsCards/>
            <TablePayments payments={data}  />
    </div>
  )
}

export default Payments