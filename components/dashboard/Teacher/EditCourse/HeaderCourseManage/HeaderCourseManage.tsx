'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import BasicInformation from './BasicInformation/BasicInformation'
import AdvancedInformation from './AdvancedInformation/AdvancedInformation'
import PublishStatus from './PublishStatus/PublishStatus'
import CourseCurriculum from './CourseCurriculum/CourseCurriculum'
import { usePathname } from 'next/navigation'
import { useCourseStore } from '@/store/course-store'
import { CourseStatus } from "@prisma/client";
type Subcategory = {
  id: string
  title: string
  categoryId: string
  description: string | null
  slug: string
}

type Category = {
  id: string
  title: string
  subCategories: Subcategory[]
}

type Tag = {
  id: string
  title: string
}

interface CourseFormPropsType{

  
   initialData: {
    status?:CourseStatus
    title?: string
    description?:string
    image?:string
    subtitle?: string
    price?:string
    allTag: Tag[]
      sections?:{
  id: string;
  courseId: string;
  title: string;
  description: string | null;
}[]
    tags?: {id:string , title:string}[]
    allCategory: Category[]
    category?: {
      id: string
      subCategory: {
        id: string
      }
    }
  }
    coursePricing:{
allowFreeCourses: boolean
  allowPaidCourses: boolean
  minPrice: string
  maxPrice: string
  
    }
courseApprove:{
approvalStatus:boolean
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
export default function CourseForm({ initialData ,coursePricing,courseApprove,courseRequired}:CourseFormPropsType) {

  
  
  const pathname = usePathname()
  const isEditing = pathname.includes('edit-course')

  const {
    completedSteps,
    activeTab,
    setActiveTab,
  } = useCourseStore()

  const tabsArray = ['basic', 'advanced', 'curriculum', 'publish']

  return (
    <Tabs
      value={activeTab}
      onValueChange={setActiveTab}
      className="w-full"
    >
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="basic">
          Basic Information
        </TabsTrigger>

        <TabsTrigger
          value="advanced"
          disabled={!completedSteps.includes('basic') && !isEditing}
        >
          Advance Information
        </TabsTrigger>

        <TabsTrigger
          value="curriculum"
          disabled={!completedSteps.includes('advanced') && !isEditing}
        >
          Curriculum
        </TabsTrigger>

        <TabsTrigger
          value="publish"
          disabled={!completedSteps.includes('curriculum') && !isEditing}
        >
          Publish Status
        </TabsTrigger>
      </TabsList>

      {tabsArray.map((tab) => {
        return (
          <TabsContent
            key={tab}
            value={tab}
            className="space-y-4 py-4"
          >
            {tab === 'basic' && (
              <BasicInformation
                initialData={initialData}
                courseRequired={courseRequired}
              />
            )}

            {tab === 'advanced' && (
              <AdvancedInformation
                initialData={initialData}
                courseRequired={courseRequired}
              />
            )}

            {tab === 'curriculum' && (
              <CourseCurriculum
                initialData={initialData}
                courseRequired={courseRequired}
              />
            )}

            {tab === 'publish' && (
              <PublishStatus
                initialData={initialData}
                coursePricing={coursePricing}
                courseApprove={courseApprove}
                courseRequired={courseRequired}
              />
            )}
          </TabsContent>
        )
      })}
    </Tabs>
  )
}