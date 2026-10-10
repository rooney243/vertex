import { DataTable } from '@/components/dashboard/DataTable/data-table'
import React from 'react'
import {columns} from './Columns'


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

const TablePayments = ({payments}:{payments:paymentsType}) => {

  return (
    <div>
        



        <DataTable columns={columns} data={payments?.data}  totalPages={payments?.totalPages} actions={<></>}  />
    </div>
  )
}

export default TablePayments