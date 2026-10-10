import { Button } from '@/components/ui/button'
import { DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { File } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


interface dataType{
    description:string
    subtitle:string
    id:string
    image:string
    name:string
    bio:string
    cvFile:string
    specialization:string | null
    respond:{
      reason:string,
      status:string
    }
    title:string
    type:string
    price:string
    instructorId:string
    Attachments:{fileURL:string}[]
    createdAt:string
  }
const LessonArchived = ({data }:{data:dataType}) => {

  
  return (
< >
    <DialogHeader>
      
      <video src={data?.Attachments[0]?.fileURL} className='h-52'  controls />
    </DialogHeader>

    {/* قسم البيانات الشخصية - تم تحسين التباعد */}
    <div className="flex items-center gap-4 bg-muted/40 p-3 rounded-lg border">
      {data?.image &&<Image
        src={data?.image}
        alt={data?.name || ''}
        height={100}
        width={100}
        className="w-14 h-14  object-cover border-2 border-background shadow-sm"
      />}
      <div className="space-y-1">
        <DialogTitle>
          {data?.title}
        </DialogTitle>
        <DialogDescription>
          {data?.createdAt}
        </DialogDescription>
      </div>
    </div>

  

    {/* زر الـ CV - تم نقله ليكون بجانب البيانات أو كـ Link مخصص بدلاً من أخذ مساحة ضخمة */}
    <Button asChild variant="outline" size="sm" className="gap-2" >
      <Link href={'#'} target="_blank" rel="noreferrer">
        <File/>
        View Attached lesson
      </Link>
    </Button>

    <Separator />

    <div>
      {data?.description}
    </div>

</>
)
}

export default LessonArchived