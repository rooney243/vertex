import { Button } from '@/components/ui/button'
import { File } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

interface AssignmentArchivedPropsType{
  data:{
    image:string
    title:string

  }
}
const AssignmentArchived = ({data}:AssignmentArchivedPropsType) => {
  return (

    
    
<div className="space-y-4">

    {/* Image / Video Preview */}
    {data?.image && (
      <div className="rounded-lg overflow-hidden border">
        <Image
          src={data.image}
          alt={data.title}
          width={800}
          height={400}
          className="w-full h-48 object-cover"
        />
      </div>
    )}

    {/* title */}
    {data?.title && (
      <p className="text-sm text-muted-foreground">
        {data.title}
      </p>
    )}

   
<Button asChild variant="outline" size="sm" className="gap-2" >
      <Link href={'#'} target="_blank" rel="noreferrer">
        <File/>
        View Attached lesson
      </Link>
    </Button>

</div>
    
  )
}

export default AssignmentArchived