import Image from 'next/image'
import React from 'react'
import CourseHeaderPrice from './CourseHeaderPrice'
import { getPlatform } from '@/actions/admin/settings/platform/get-platform'


interface courseheaderPropsType{
course:{
  title:string
  price :number
  image:string
  instructor:{
  name:string
  image?:string 
}
}  

}
const CourseHeader = async ({ course }:courseheaderPropsType) => {
  const platform = await getPlatform()

  return (
    <div className="px-10 py-16 bg-sidebar text-sidebar-foreground flex flex-col lg:flex-row gap-12">

      {/* القسم الأيسر – معلومات الكورس */}
      <div className="flex flex-col gap-7 lg:w-2/3">

        {/* عنوان الكورس */}
        <h2 className="text-3xl sm:text-4xl font-bold leading-tight max-w-4xl">
          {course?.title}
        </h2>

        {/* وصف الكورس */}
        <p className="text-sidebar-foreground/70 text-lg leading-relaxed max-w-3xl">
          Become a Full-Stack Web Developer with just ONE course. HTML, CSS, Javascript, Node, React, PostgreSQL, Web3 and DApps
        </p>

        {/* معلومات سريعة */}
        <div className="flex flex-wrap gap-6 text-sidebar-foreground/60 text-sm">
          <div>
            <span className="text-sidebar-foreground font-medium">Created by:</span>{' '}
            {course.instructor.name}
          </div>

          <div>
            <span className="text-sidebar-foreground font-medium">Last updated:</span>{' '}
            Last Updated
          </div>

          <div>
            <span className="text-sidebar-foreground font-medium">Reviews:</span>{' '}
            Reviews number
          </div>

          <div>
            <span className="text-sidebar-foreground font-medium">Enrollments:</span>{' '}
            Enrollment number
          </div>
        </div>

        <CourseHeaderPrice
          platform={platform}
          price={course?.price}
        />

      </div>

      {/* القسم الأيمن – صورة / شارة */}
      <div className="lg:w-1/3 flex items-center justify-center">
        {course?.image && (
          <Image
            src={course?.image}
            width={240}
            height={140}
            alt="Course badge"
            className="object-contain"
          />
        )}
      </div>
    </div>
  )
}

export default CourseHeader