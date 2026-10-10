import React from "react"
import {  Tag as TagIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"


import {columns} from './columns'
import { DataTable } from "../../DataTable/data-table"
import { AddTagDialog } from "./AddTagDialog"



interface tagPropsType{
 tags:{
  tags:{
   id: string
  title:string
  courses:number
 }[]
 totalPages:number
 }
}
const Tag = ({ tags }:tagPropsType) => {

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <TagIcon className="h-6 w-6" />

            <h1 className="text-2xl font-semibold tracking-tight">
              Tags
            </h1>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage tags used to organize and filter courses.
          </p>
        </div>

        <AddTagDialog  />
      </div>

      {/* Content */}
      <Card>
        <CardHeader>
          <CardTitle>All Tags</CardTitle>

          <CardDescription>
            View and manage all course tags.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
            <DataTable columns={columns}  data={tags?.tags} totalPages={tags?.totalPages}   />
        </CardContent>
      </Card>

    </div>
  )
}

export default Tag