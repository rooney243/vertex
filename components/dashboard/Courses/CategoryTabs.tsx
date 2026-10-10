"use client"

import { Button } from "@/components/ui/button"
import FilterSheet from "./CourseFilters/FilterSheet"
import { useRouter, useSearchParams } from "next/navigation"

interface categoryTabsPropsType{
tabs:{
id:string
title:string
}[]
filters:{
  subCategories:{
    id:string
    title:string
  }[]
  tags:{
    id:string
    title:string
  }[]
  hasFreeCourses:boolean
  hasPaidCourses:boolean
}
}
export default function CategoryTabs({tabs,filters}:categoryTabsPropsType) {

const searchParams=useSearchParams()
  const category = searchParams.get("category")
const router=useRouter()
  const handleCategory = (categoryId: string) => {
    const params = new URLSearchParams(searchParams)

    params.set("category", categoryId)

    router.push(`?${params.toString()}`)
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {tabs.map((cat, index) => (
        <Button
        onClick={()=>{handleCategory(cat?.id)
        }}

          key={index}
          variant={cat?.id === category ? "default" : "outline"}
          className="shrink-0 rounded-full"
        >
          {cat?.title}
        </Button>
      ))}

      <FilterSheet filters={filters}/>
    </div>
  )
}