import React from 'react'
import CourseDescription from './CourseDescription'
import CourseContent from './CourseContent'
import CourseInstructor from './CourseInstructor'
import CourseReviews from './Reviews/CourseReviews'
import CourseHeader from './CourseHeader/CourseHeader'


interface courseIDPropsType{
  course:{


  title:string
  price :number
  image:string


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
      description:string
      instructor:{
        image?:string
        name:string
        specialization:string
        id:string
      }
      RatingStats:{
        averageRating:number
        totalReviews:number
        counts:number[]
      }
      reviews:{
      name:string 
    , rate:number 
    ,comment:string
    }[]
  }
}
const CourseID = ({course}:courseIDPropsType) => {

  
  return (
    <div>
    <CourseHeader course={course} />

    <div className='flex md:flex-row flex-col px-5 md:px-10 pt-20 gap-5'>
      <div className='w-full md:w-2/3'>
              <h2 className="text-2xl font-semibold " >Course Content</h2>
    <CourseContent contentStats={course?.contentStats} sections={course?.sections} />

      </div>
    <CourseInstructor instructor={course.instructor}/>
    </div>

    <CourseDescription description={course.description}  />
    
    <CourseReviews ratingStats={course.RatingStats} reviews={course.reviews} />
    </div>

  )
}

export default CourseID