
'use client'

import {
  FieldGroup,
  FieldLegend,
  FieldSet,
  FieldTitle
} from '@/components/ui/field'
import { Separator } from '@/components/ui/separator'
import { useState } from 'react'
import CourseStepActions from '../CourseStepActions'
import PublishStatusSelect from './SelectStatusCourse'
import { useParams } from 'next/navigation'
import CoursePricing from './CoursePricing'
import { CourseStatus } from '@prisma/client'


interface PublishStatusPropsType{
initialData:{
  price?:string
  status?:CourseStatus
}
courseApprove:{
approvalStatus:boolean
}
    coursePricing:{
allowFreeCourses: boolean
  allowPaidCourses: boolean
  minPrice: string
  maxPrice: string
  
    }
courseRequired:{
      description:boolean,
  image:boolean,
  category:boolean,
  tag:boolean,
  section:boolean,
  lesson:boolean,
  project:boolean,
  quiz:boolean,
  }
}
export default function PublishStatus({ initialData ,courseApprove,coursePricing,courseRequired}:PublishStatusPropsType) {

  const [courseType, setCourseType] = useState<"FREE" | "PAID">(
  coursePricing.allowFreeCourses ? "FREE" : "PAID"
)
  const [price, setPrice] = useState(initialData?.price || '')
const [status, setStatus] = useState <CourseStatus> (initialData?.status ?? "DRAFT")

const {idCourse:id}=useParams <{idCourse:string}>()
  return (
    <FieldSet>
      <FieldLegend>
        <FieldTitle className="text-2xl pb-5">
          Publish Settings
        </FieldTitle>
      </FieldLegend>

      <Separator />

      <FieldGroup className="py-8 space-y-6">
       <CoursePricing
       coursePricing={coursePricing}
  price={price}
  setPrice={setPrice}
  courseType={courseType}
  setCourseType={setCourseType}
  initialData={initialData}
/>
<PublishStatusSelect

approvalStatus={courseApprove?.approvalStatus}
  value={status}
  onChange={setStatus}
  initialData={initialData?.status ?? "DRAFT"}
/>

      </FieldGroup>

<CourseStepActions
  data={{
    id,
    price: Number(price || '0'),
    status
  }}
  coursePricing={coursePricing}
    courseRequired={courseRequired}
/>
    </FieldSet>
  )
}