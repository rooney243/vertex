"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ViewDialog from "./ViewDialog"
import { GradeAssignment } from "./GradeAssignment"
import { MoreHorizontal } from "lucide-react"


interface DropDownMenuPropsType{
  submissionId: string, 
   grade: string | null
  }

export function DropDownMenu({submissionId,grade}:DropDownMenuPropsType) {
  return (
    <DropdownMenu >
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
  <MoreHorizontal className="h-4 w-4" />
</Button>
      </DropdownMenuTrigger >
      <DropdownMenuContent className="w-fit">
           
          <DropdownMenuContent align="end">
  {grade ? (
    <DropdownMenuItem asChild>
      <ViewDialog  submissions={[]} />
    </DropdownMenuItem>
  ) : (
    <DropdownMenuItem asChild >
      <GradeAssignment submissionId={submissionId} />
    </DropdownMenuItem>
  )}

  <DropdownMenuItem className="w-fit">
    Previous submission
  </DropdownMenuItem>
</DropdownMenuContent>
         
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
