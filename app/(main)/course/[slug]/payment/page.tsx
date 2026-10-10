import { getPlatform } from '@/actions/admin/settings/platform/get-platform';
import { getCourse } from '@/actions/course/get-course';
import PaymentPage from '@/components/dashboard/Course/PaymentPage'
import React from 'react'

const page = async({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

      const course = await getCourse(slug)
    const platform=await getPlatform()

  return (

        <PaymentPage slug={slug} course={course} platform={platform}  />
        
  )
}

export default page