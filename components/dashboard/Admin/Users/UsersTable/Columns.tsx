"use client"

import { createColumnHelper } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { redirect, RedirectType } from "next/navigation"
import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type User = {
  id: string
  name: string
  email: string
  createdAt: string
  accountStatus: string
}
// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, User>()

export const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Name",
  }),
  columnHelper.accessor("email", {
    header: "Email",
  }),
    columnHelper.accessor("createdAt", {
    header: "Created At",
  }),
      columnHelper.accessor("accountStatus", {
    header: "Account Status",
  }),
      columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
    
        return (

        <Button
        variant={"secondary"}
            onClick={() =>redirect(`users/${row?.original?.id}`,RedirectType.push)            }
          >
            View Profile
          </Button>
)
    }
})      
 
])