import React from 'react'
import CourseFilters from './CourseFilters'
import CourseCard from './CourseCard'


interface myCoursesPropsType{
  myCourses:{
    id:string
    image:string
    title:string
    instructorName:string
    progress:number
    isCompleted:"in-progress" | "completed"
  }[]
}
const MyCourses = ({myCourses}:myCoursesPropsType) => {

  
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">
          My Courses
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage and continue your learning journey.
        </p>
      </div>

      <CourseFilters />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
       {
        myCourses?.map((course,index)=>(             
           <CourseCard 
              key={index}
                courseId={course?.id}
                image={course?.image}
                title={course?.title}
                instructor={course?.instructorName}
                progress={course?.progress}
                status={course?.isCompleted}
              />
))
       }
      </div>
    </div>
  )
}

export default MyCourses