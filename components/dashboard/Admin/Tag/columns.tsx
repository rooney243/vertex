"use client"

import { createColumnHelper } from "@tanstack/react-table"

import {  Trash2 } from "lucide-react"
import { deleteTag } from "@/actions/admin/tag/delete-tag"
import { EditTagDialog } from "./EditTagDialog"
import { Button } from "@/components/ui/button"
import { DataTableFeatures } from "../../DataTable/data-table-features"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  id: string
  title:string
  courses:number
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, Payment>()

export const columns = columnHelper.columns([
  columnHelper.accessor("title", {
    header: "title",
  }),
  columnHelper.accessor("courses", {
    header: "Courses",
  }),
  columnHelper.display({
    id: "select",
   
    cell: ({ row }) => (
     <div className="flex justify-end gap-2">
             
                 <Button
                    variant={"secondary"}
                  className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  title="Edit"
                  asChild
                >

                  <EditTagDialog initialData={{id:row?.original.id,title:row.original.title}}/>
                </Button>

                <Button
                    variant={"destructive"}
                  className="rounded-md p-2 text-red-500 hover:bg-red-50"
                  title="Delete"
                  onClick={async()=>{ await deleteTag(row.original.id) }}
                  
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            

    ),
    enableSorting: false,
    enableHiding: false,
  }),

  

])