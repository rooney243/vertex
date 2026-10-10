import React from 'react'
import CourseContentEnrolled from './CourseTabsEnrolled/CourseContentEnrolled/CourseContentEnrolled'
import CourseReviewEnrolled from './CourseTabsEnrolled/CourseContentEnrolled/CourseReviewEnrolled'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CourseDiscussion from './CourseTabsEnrolled/CourseDiscussionEnrolled/courseDiscussions/CourseDiscussion'


interface courseIDPropsType{
  course:{
    id:string
    title:string
    description:string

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

const CourseIDEnrolled = ({ course }:courseIDPropsType) => {

  return (
    <div className="w-full">
      <Tabs defaultValue="preview" className="w-full">

        {/* Tabs Header */}
        <div className="border-b border-border">
          <div className="px-10">
            <TabsList variant="line" className="gap-10">
              <TabsTrigger
                value="preview"
                className="text-base font-medium data-[state=active]:text-foreground"
              >
                Course
              </TabsTrigger>

              <TabsTrigger
                value="code"
                className="text-base font-medium data-[state=active]:text-foreground"
              >
                Discussion
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        {/* Tabs Content */}
        <div className="w-full">

          {/* Course Tab */}
          <TabsContent value="preview">
            <div className="px-10 py-10 space-y-12">
              <h2 className="text-2xl font-semibold text-foreground">
                {course?.title}
              </h2>

              <CourseContentEnrolled
                instructor={course?.instructor}
                contentStats={course?.contentStats}
                sections={course?.sections}
              />

              <CourseReviewEnrolled
                ratingStats={course?.RatingStats}
                reviews={course.reviews}
              />
            </div>
          </TabsContent>

          {/* Discussion Tab */}
          <TabsContent value="code">
            <div className="px-10 py-10">
              <CourseDiscussion idCourse={course.id} />
            </div>
          </TabsContent>

        </div>
      </Tabs>
    </div>
  )
}

export default CourseIDEnrolled