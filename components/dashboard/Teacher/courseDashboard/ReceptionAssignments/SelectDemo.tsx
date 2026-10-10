'use client'
import { useDataTable } from "@/components/dashboard/DataTable/use-data-table"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SelectDemoPropsType{
  data:{
    lessonId:string
    lesson:{
      title:string
    }
  }[]
}
export function SelectDemo({data }:SelectDemoPropsType) {

  const { searchParams, updateParams } = useDataTable()

  return (
       <Select
      value={searchParams.get("assignmentId") ?? ""}
      onValueChange={(value) => updateParams("assignmentId", value)}
    >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Select a section" />
      </SelectTrigger>
      <SelectContent >
        <SelectGroup >
          <SelectLabel>Assignments</SelectLabel>
         {data?.map((i,index)=>{return (
            <SelectItem value={i.lessonId} key={index}>{i.lesson.title}</SelectItem>
         )
         })}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
