'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'


interface CourseInstructorProps{
  instructor:{
    image?:string
    name:string
    specialization:string
    id:string
  }
}
const CourseInstructor = ({instructor}:CourseInstructorProps) => {
const router=useRouter()

return (
<div className="w-1/3 rounded-xl p-5 h-fit 
   flex flex-col gap-4  shadow-md border ">

  {/* العنوان */}
  <h2 className="text-lg font-semibold border-b  pb-2">
    Instructor
  </h2>

  {/* بيانات المدرّس */}
  <div className="flex items-center gap-4">
    {instructor?.image ? <Image
      src={instructor?.image || ''}
      width={80}
      height={80}
      alt="Instructor avatar"
      className="rounded-full border "
    />: <span       className="rounded-full h-10 w-10 items-center flex justify-center  border "
>{instructor?.name?.[0]}</span>}

    <div className="flex flex-col">
      <span className="font-semibold text-base cursor-pointer" 
      onClick={()=>{router.push(`/profile/${instructor?.id}`)}}>
        {instructor?.name}
      </span>
      <span className="text-sm ">
        {instructor?.specialization}
      </span>
    </div>
  </div>
</div>

  )
}

export default CourseInstructor