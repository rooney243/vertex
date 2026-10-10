import { Button } from '@/components/ui/button'
import { DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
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
  }
const InstructorArchived = ({data }:{data:dataType}) => {

  
  return (
<>
    <DialogHeader>
      <DialogTitle >
        {data?.title }
      </DialogTitle>
      {/* الـ Description مهم للـ Accessibility وبشيل أي تحذير بالكونسول */}
      <DialogDescription>
        Review the profile information below before making a decision.
      </DialogDescription>
    </DialogHeader>

    {/* قسم البيانات الشخصية - تم تحسين التباعد */}
    <div className="flex items-center gap-4 bg-muted/40 p-3 rounded-lg border">
      {data?.image &&<Image
        src={data?.image}
        alt={data.name}
        height={100}
        width={100}
        className="w-14 h-14 rounded-full object-cover border-2 border-background shadow-sm"
      />}
      <div className="space-y-1">
        <h2 className="font-semibold text-base leading-none">
          {data?.name}
        </h2>
        <p className="text-sm text-muted-foreground">
          {data.specialization}
        </p>
      </div>
    </div>

    {/* قسم الـ Bio مع تفاصيل ناعمة */}
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-foreground/80">
        Bio
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed bg-background p-3 rounded-md border border-dashed">
        {data.bio}
      </p>
    </div>

    <Button asChild variant="outline" size="sm" className="gap-2" >
      <Link href={data?.cvFile} target="_blank" rel="noreferrer">
        <File/>
        View Attached CV
      </Link>
    </Button>


</>
)
}

export default InstructorArchived