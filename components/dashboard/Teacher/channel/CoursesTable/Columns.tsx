"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"

import DropdownMenuComponent from "./DropdownMenuComponent"
import { formatCurrency } from "@/lib/formatCurrency"
import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features"
// تعريف نوع البيانات القادمة من Prisma

interface CourseType {
  id: string
  title: string
  price: number
  status: string
}
export type platform={ 
  name: string; 
      id: string; 
       description: string | null; 
       logoURL: string; 
       timezone: string | null; 
       defaultCurrency: string ;
        defaultLanguage: string;
         contactEmail: string; } 

export const columns = (
  platform: platform
): ColumnDef<DataTableFeatures, CourseType>[] =>[
  {
    accessorKey: "title",
    header: "Course Name",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = row.original.price || 0
      
      return <div className="font-medium">{formatCurrency(price,platform?.defaultCurrency)}</div>
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status || 'DRAFT'

      
      return (
        <Badge variant={status==='PUBLISHED' ? "default" : "secondary"}>
          {status}
        </Badge>
      )
    },
  },
  {
    id: "actions", // عمود الأزرار (تعديل/حذف)
    cell: ({ row }) => {
      const { id } = row.original

      return (
        <DropdownMenuComponent courseId={id}/>
      )
    },
  },
]