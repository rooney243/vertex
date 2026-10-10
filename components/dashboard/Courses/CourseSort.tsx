'use client'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, useSearchParams } from "next/navigation"

export default function CourseSort({totalCourses}:{totalCourses:number}) {

const searchParams=useSearchParams()
const router=useRouter()

 const handleSort = (sortName: string) => {
    const params = new URLSearchParams(searchParams)

    params.set("sort", sortName)

    router.push(`?${params.toString()}`)
  }

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{totalCourses}</span> courses found
      </p>


      <div className="flex gap-5 items-center">
        <span>Sort By :</span>
              <Select defaultValue="rating" onValueChange={(sortName)=>{
                handleSort(sortName)
              }}  >
        <SelectTrigger className="w-42.5">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="rating">Highest Rated</SelectItem>
          <SelectItem value="enrolled">Most Enrolled</SelectItem>
          <SelectItem value="price">Price: Low to High</SelectItem>
        </SelectContent>
      </Select>
 
        </div>  
   </div>
  )
}