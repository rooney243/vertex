"use client"

import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features"
import { createColumnHelper } from "@tanstack/react-table"
// import DropDown from "./DropDown"

export type PopularCourse = {
  id: string
  title: string
  avarageRating: number

    TotalPayments: number
    ReviewCounts: number

    totalEnrollment: number
}

const columnHelper = createColumnHelper<DataTableFeatures,PopularCourse>()

export const columns = [
  columnHelper.accessor("title", {
    header: "Title",
  }),

  columnHelper.accessor(
    (row) => row.totalEnrollment ?? 0,
    {
      id: "enrollments",
      header: "Enrollments",
    }
  ),


  columnHelper.accessor(
    (row) => row?.TotalPayments ?? 0,
    {
      id: "payments",
      header: "Payments",
    }
  ),


  columnHelper.accessor(    (row) => row?.avarageRating ?? 0,
 {
    header: "Average Rating",
  }),

  columnHelper.accessor(
    (row) => row?.ReviewCounts ?? 0,
    {
      id: "reviews",
      header: "Reviews",
    }
  ),

  
//   columnHelper.display({
//     id: "actions",
//     cell: () => {
//       return <DropDown />
//     },
//   }),
]