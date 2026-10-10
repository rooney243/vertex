"use client"

import { createColumnHelper } from "@tanstack/react-table"
import PaymentDetailsDialog from "./PaymentDetailDialog"
import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features"

 export type data = {
  id: string
  studentName: string
  studentEmail: string
  courseName: string
  courseId: string
  paymentAmount: number
  paymentStatus: string
  paymentDate: string
  enrollmentId: string
}

const columnHelper = createColumnHelper<DataTableFeatures,data>()

export const columns = [
  columnHelper.accessor("studentName", {
    header: "Student",
  }),

  columnHelper.accessor("courseName",
    {
      id: "course",
      header: "Course",
    }
  ),


  columnHelper.accessor(
    "paymentAmount",
    {
      id: "amount",
      header: "Amount",
    }
  ),


  columnHelper.accessor(  "paymentStatus",
 {
    header: "status",
  }),
  columnHelper.accessor(  "paymentDate",
 {
    header: "Payment Date",
    
  }),

//   columnHelper.accessor(
//     (row) => row?.ReviewCounts ?? 0,
//     {
//       id: "reviews",
//       header: "Reviews",
//     }
//   ),

  
  columnHelper.display({
    id: "actions",
    header:"Action",
    cell: ({row}) => {
      return <PaymentDetailsDialog  payment={row.original}/>
    },
  }),
]