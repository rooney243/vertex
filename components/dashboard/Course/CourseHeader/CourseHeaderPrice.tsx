'use client'

import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/formatCurrency'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'


interface CourseHeaderPricePropsType{
  price:number
  platform:{
  defaultCurrency:string    
  } | null
}
const CourseHeaderPrice = ({ price, platform }:CourseHeaderPricePropsType) => {
  const router = useRouter()
  const { slug } = useParams()

  return (
    <div className="flex items-center gap-6 mt-4">

      {/* السعر */}
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold text-sidebar-foreground">
          {formatCurrency(price, platform?.defaultCurrency ?? '')}
        </span>

        {/* <span className="text-sidebar-foreground/60 line-through text-lg">
          {formatCurrency(129.99, platform?.defaultCurrency)}
        </span> */}
      </div>

      {/* زر التسجيل */}
      <Button
        variant="default"
        onClick={() => {
          router.replace(`/course/${slug}/payment`)
        }}
        className="px-8 py-5 text-base font-semibold"
      >
        Enroll Now
      </Button>

    </div>
  )
}

export default CourseHeaderPrice