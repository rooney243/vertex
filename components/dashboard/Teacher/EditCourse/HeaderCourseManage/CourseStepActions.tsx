
'use client'

import { addCourse } from '@/actions/teacher/course/add-course'
import { editCourse } from '@/actions/teacher/course/edit-course'
import { Button } from '@/components/ui/button'
import { useCourseStore } from '@/store/course-store'
import { useParams, usePathname, useRouter } from 'next/navigation'

import { basicCourseSchema } from '../CourseValidationSchema/BasicCourseSchema' 
import { advancedCourseSchema } from '../CourseValidationSchema/AdvancedCourseSchema' 
import { curriculumCourseSchema } from '../CourseValidationSchema/CurriculumCourseSchema' 
import { publishCourseSchema } from '../CourseValidationSchema/PublishCourseSchema' 
import { toast } from 'sonner'
import { CourseStatus } from '@prisma/client'


interface CourseStepActionsPropsType{
  data: | {
        id: string
        description: string
        image: string | File
      }
    | {
        id?: string
        title: string
        subtitle: string
        subCategoryId: string
        categoryId:string
        tags?: { id: string; title: string }[] | string[]
      }
    | {
        id: string
        status: CourseStatus
        price: number
      }
      |{
         sections:{
  id: string;
  courseId: string;
  title: string;
  description: string | null;
}[]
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

     coursePricing?:{
allowFreeCourses: boolean
  allowPaidCourses: boolean
  minPrice: string
  maxPrice: string
  
    }
}
const CourseStepActions = ({ data, courseRequired ,coursePricing}:CourseStepActionsPropsType) => {

  
  const {
    activeTab,
    completeStep,
    setActiveTab,
    courseId,
    setCourseId,
    courseData,
  } = useCourseStore()

  const pathname = usePathname()
  const { idCourse } = useParams <{idCourse:string}>()
  
const router=useRouter()
  const tabsArray = ['basic', 'advanced', 'curriculum', 'publish']
  const currentIndex = tabsArray.indexOf(activeTab)
  const isLastStep = currentIndex === tabsArray.length - 1

let id=courseId
if(pathname.includes('edit-course'))
{
  id=idCourse
}

  const handleNext = () => {
    completeStep(activeTab)

    const nextTab = tabsArray[currentIndex + 1]

    if (nextTab) {
      setActiveTab(nextTab)
    }
  }

  const validateCourse = () => {
    let result

    if (activeTab === 'basic') {
      result = basicCourseSchema(courseRequired).safeParse(data)
    }

    if (activeTab === 'advanced') {
      result = advancedCourseSchema(courseRequired).safeParse(data)
    }

    if (activeTab === 'curriculum') {
      result = curriculumCourseSchema(courseRequired).safeParse(data)
    }

    if (activeTab === 'publish') {
      const finalData = {
        ...courseData,
        ...data,
      }
if (!coursePricing) {
  
  return
}

  console.log(finalData);

      result = publishCourseSchema(coursePricing).safeParse(finalData)
    }
if (!result) {
  return;
}
if (!result.success) {
  const errors = result.error.flatten().fieldErrors

  const firstError = Object.values(errors)
    .flat()
    .find(Boolean)

  toast.error(firstError || "Please check the required fields")


  return false
}

return true
  }

  const handleSave = async () => {
    const isValid = validateCourse()



    
    if (!isValid) {
      return
    }

    if (
      activeTab === 'basic' &&
      pathname?.includes('add-course')
       &&'title' in data
    ) {
      const newCourseId = await addCourse({
        courseName: data?.title,
        subtitle: data?.subtitle,
        subCategoryId: data?.subCategoryId,
        tags: data.tags?.map((tag) =>
          typeof tag === "string" ? tag : tag.id
        ) ?? []
            
      })

      setCourseId(newCourseId)
    }

    else if (activeTab === 'advanced' && 'description' in data) {
      // curriculum save
   await editCourse({
        id,
        description: data?.description,
        image: data?.image,
      })

    }

    else if(activeTab!='curriculum'  ){
 
      await editCourse({
          ...data,
         id,
           tags:'tags' in data ? 
            data.tags?.map((tag) =>
          typeof tag === "string" ? tag : tag.id
        ) ?? [] : undefined ,

        // title: data?.title,
        // subtitle: data?.subtitle,
        // subCategoryId: data?.subCategoryId,
        // description: data?.description,
        // image: data?.image,
      })
    }

    handleNext()
  }

  const handlePublish = async () => {
    const isValid = validateCourse()


    
    if (!isValid) {
          console.log('hello worldasdasdsadsadasd')

      return
    }


    // const finalData = {
    //   ...courseData,
    //   ...data,
    // }


    if (pathname?.includes('add-course') && 'title' in data) {
      await editCourse({
    ...courseData,
      ...data,
        id: courseId,
        tags: data.tags?.map((tag) =>
    typeof tag === "string" ? tag : tag.id
  ) ?? [],
      })
    } else if ('status' in data) {
      await editCourse({
        status:data?.status,
        price:data?.price,
        id: idCourse,
      })
    }

    toast.success('Course Published!',{position:"bottom-right"})
    router.push('/channel')
  }

  return (
    <div className="flex justify-between mt-6">
      <Button variant="ghost">
        Cancel
      </Button>


{activeTab!='curriculum'? <Button
        onClick={isLastStep ? handlePublish : handleSave}
      >
        {isLastStep ? 'Save & Publish' : 'Save & Next'}
      </Button>:

      <Button variant={'default'} onClick={ ()=>{handleNext()} }>
        Next
      </Button>
}    </div>
  )
}

export default CourseStepActions