"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { redirect,RedirectType } from "next/navigation"
import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.


export type Teacher = {
    bio:string,
    cvFile:string,
    id:string,
    image:string,
    name:string,
    email:string,
    accountStatus:string
    specialization:string | null,

  // id: string
  // amount: number
  // type: "lesson" | "course" | "all" | "assignment" | "upgrade"
  // title: string
  // date:string
  // reqStatus:'archived' | 'all' | 'pending'
  //  data:{
  // }
}
export const columns: ColumnDef<DataTableFeatures,Teacher>[] = [


  {
    header: "Name",
    accessorKey:'name',
    cell: ({ row }) => row.original?.name,
  },
  {
    header: "Email",
    accessorKey:'email',
    cell: ({ row }) => row.original?.email,
  },
  
  {
    accessorKey: "specialization",
    header: "Specialztion",
    cell: ({ row }) => row.original?.specialization,

  },

  {
    accessorKey: "accountStatus",
    header: "Account Status",
    cell: ({ row }) => row.original?.accountStatus,
  },

  {
  header: "Action",
  accessorKey:'action',
  cell: ({ row }) => {
    return(
        <Button
        variant={"secondary"}
            onClick={() =>redirect(`teachers/${row?.original?.id}`,RedirectType.push)            }
          >
            View Profile
          </Button>
        // <ActionDropDown instructorId={row?.original?.id}/> 
)

  },
}
];