'use client'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation";

export function SelectDemo() {
const router=useRouter()
  const searchParams = useSearchParams()

  return (
    <Select 
   onValueChange={(value) => {
  const params = new URLSearchParams(searchParams.toString())

  // بس الـ sort يتغير
  params.set("sort", value)

  router.push(`/courses/search?${params.toString()}`)
}}
    
    
    >
      <SelectTrigger className="w-full max-w-48">
        <SelectValue placeholder="Most Revelent" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="Relevant">Most Relevant</SelectItem>
          <SelectItem value="HighestRated">Highest Rated</SelectItem>
           <SelectItem value="MostEnrolled">Most Enrolled</SelectItem>
          <SelectItem value="Newest">Newest</SelectItem>
          
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
