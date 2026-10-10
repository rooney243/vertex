'use client'
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useRouter } from "next/navigation";


interface ToggleGroupSpacingPropsType{
  tags:{
    id:string
    title:string
  }[]
}
export function ToggleGroupSpacing({tags}:ToggleGroupSpacingPropsType) {

  const router=useRouter()
  
  return (
    <ToggleGroup
    
     onValueChange={(value)=>{

       const params = new URLSearchParams()

    value.forEach((id) => {
      params.append("tagId", id)
    })

    router.push(`/courses/search?${params.toString()}`)
     }}
      className="m-10"
      type="multiple"
      size="lg"
 
      variant="outline"
      spacing={5}
    >
{tags?.map((tag,index)=>(
      <ToggleGroupItem key={index} value={tag?.id} aria-label="Toggle top">
        {tag?.title}
      </ToggleGroupItem>))}
      </ToggleGroup>
  )
}
