"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ReceptionDialog } from "../ReceptionDialog/ReceptionDialog"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import ReceptionArchivedDialog from "../../ReceptionArchived/ReceptionArchivedDialog"
import LessonPendingReceptionDialog from "../../LessonReception/LessonPendingReceptionDialog"
import AssignmentPendingReceptionDialog from "../../AssignmentReception/AssignmentPendingReceptionDialog"
import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export type Payment = {
  id: string
  amount: number
  type: "lesson" | "course" | "all" | "assignments" | "upgrade"| "project"
  title: string
  date:string
  reqStatus:'archived' | 'all' | 'pending'
   data:{
     description:string
    subtitle:string
    id:string
    image:string
    name:string
    attachments:string
    respond:{
      reason:string,
      status:string
    }
    title:string
    type:"lesson" | "course" | "upgrade" | "project"| "assignments" ,
    bio:string 
    cvFile:string
     specialization:string
    price:string
    instructorId:string
     Attachments:{fileURL:string}[]
    createdAt:string

    reqId: string;
    approvalStatus: "APPROVED" | "REJECTED";
   
  }
}



export const columns: ColumnDef<DataTableFeatures,Payment>[] = [
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "submittedBy",
    header: "Submitted By",
  },
  
  // {
  //   accessorKey: "date",
  //   header: "Date",
  // },
  
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ row ,table}) => {
     
      return (

        
        <>




{    row.original.type==='course' &&
(row.original.reqStatus==='archived'?
  <ReceptionArchivedDialog data={row.original?.data} platform={table.options.meta?.platform ?? null }/>
  :
    <Button variant={"outline"} className="capitalize"> 
          <Link href={`reception/${row.original?.type}/${row.original?.data.id}`} >
          View {row.original?.type}
          </Link>
        </Button>
)
}

{     row.original.type==='upgrade' && 
(

  row.original.reqStatus==='archived'?
  
  <ReceptionArchivedDialog data={row.original?.data} platform={table.options.meta?.platform ?? null}/>
  :
<ReceptionDialog data={row.original?.data}/>
 
)

  }

{     row.original.type==='lesson' && 
(

  row.original.reqStatus==='archived'?
  
  <ReceptionArchivedDialog data={row.original?.data} platform={table.options.meta?.platform ?? null}/>
  :
  
<LessonPendingReceptionDialog data={row?.original?.data}/>
  
)

  }

  
{     row.original.type==='assignments' && 
(

  row.original.reqStatus==='archived'?
  
  <ReceptionArchivedDialog data={row.original?.data} platform={table.options.meta?.platform ?? null} />
  :
  
<AssignmentPendingReceptionDialog data={row?.original?.data}/>
  
)

  }


      </>
      )
  }}
  
]