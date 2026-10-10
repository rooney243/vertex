'use client'
import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../ui/card'
import { Button } from '../../ui/button'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { formatCurrency } from '@/lib/formatCurrency'


interface carddPropsType{
  course:{
    id:string
    price:string
    image:string
    title:string
    subTitle:string
    instructorName:string
    averageRating:number
    totalReviews:number
    totalHours:number
    totalLessons:number
  }
  platform:{
    defaultCurrency:string
  }|null
}
const Cardd = ({course,platform}:carddPropsType) => {
  
  const router=useRouter()
  return (
    
 <Card className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-xl">
  {/* صورة الكارد */}
  <div className="relative w-[calc(100%-2rem)] mx-4  h-11 sm:h-48 md:h-56 rounded-xl overflow-hidden shadow-inner">
    <Image
      src={course?.image}
      alt="Event cover"
      fill
      className="object-cover brightness-90 dark:brightness-70 transition-transform duration-300 hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/20 dark:bg-black/30 transition-all" />
   
  </div>

  {/* محتوى الكارد */}
  <CardHeader className="px-4 ">
     <CardTitle className="text-xl font-extrabold text-gray-900 dark:text-gray-100">

      {course?.title}

    </CardTitle>
    <CardDescription className="text-sm text-gray-600 dark:text-gray-300 mt-1">
      <div>{course?.subTitle}</div>
      <div>{course?.instructorName}</div>
  </CardDescription>
  </CardHeader>

  {/* تفاصيل إضافية */}
  <CardContent className="flex flex-wrap gap-2 px-4 ">
    {[
      `⭐ ${course?.averageRating}`,
      `${course?.totalReviews} ratings`,
      `${course?.totalHours} total hours`,
      `${course?.totalLessons} lectures`,
      // "All Levels",
    ].map((item, index) => (
      <span
        key={index}
        className="border border-gray-300 dark:border-gray-600 px-3 py-1 rounded-full text-xs text-gray-700 dark:text-gray-200 font-medium"
      >
        {item}
      </span>
    ))}
  </CardContent>

  {/* الفوتر */}
  <CardFooter className="flex justify-between items-center px-4 ">
    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{formatCurrency(Number(course?.price),platform?.defaultCurrency ?? '')}</p>
    <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-transform active:scale-[0.98]"
    onClick={()=>{
          router.push(`${course?.id}`)
    }}
    >
 View Course
    </Button>
  </CardFooter>
</Card>

)
}

export default Cardd