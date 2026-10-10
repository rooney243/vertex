import React from 'react'
import { Button } from "@/components/ui/button"
import { Eye, MoreHorizontal, Trash } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { deleteCourse } from "@/actions/teacher/course/delete-course"
import { useRouter } from "next/navigation"

const DropdownMenuComponent = ({courseId}:{courseId:string}) => {


  const router=useRouter()


const submitDeleteHandler=async(courseId:string)=>{

   await deleteCourse(courseId)

    
}


return (
<DropdownMenu >
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={()=>{router.push(`courses/${courseId}/dashboard`)}}>
              <Eye className="mr-2 h-4 w-4" /> View
            </DropdownMenuItem>
            {/* <DropdownMenuItem onClick={()=>{router.push(`channel/courses/${courseId}`)}}>
              <Pencil className="mr-2 h-4 w-4" /> Edit
            </DropdownMenuItem> */}
            <DropdownMenuItem className="text-red-600" onClick={()=> submitDeleteHandler(courseId)}>
              <Trash className="mr-2 h-4 w-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>  )
}

export default DropdownMenuComponent