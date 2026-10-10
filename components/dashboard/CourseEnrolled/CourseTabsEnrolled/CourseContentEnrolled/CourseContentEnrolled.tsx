import CourseContent from '@/components/dashboard/Course/CourseContent'
import CourseInstructor from '@/components/dashboard/Course/CourseInstructor'
import React from 'react'

interface courseContentEnrolledType{
        sections:{
    id:string
    title:string,
    lessons:{
      title:string
      id:string
      type:'project' | 'lesson'
      accessAble:boolean
      duration:string
    }[]
  }[],
  contentStats:{
    sectionsCount:number
    lessonsCount:number
    totalDuration:number
  },
      

      instructor:{
        image?:string
        name:string
        specialization:string
        id:string
      }

}
const CourseContentEnrolled = ({instructor,sections,contentStats}:courseContentEnrolledType) => {
  return (
    <div className='flex px-10 gap-5'>


      <div className='w-2/3'>
              <h2 className="text-2xl font-semibold " >Course Content</h2>
    <CourseContent  contentStats={contentStats} sections={sections}/>

      </div>
    <CourseInstructor instructor={instructor}  />
    </div>
  )
}

export default CourseContentEnrolled