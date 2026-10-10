import { getCoursesByCategory } from '@/actions/course/get-courses-by-category';
import Topic from '@/components/dashboard/Topic/Topic';
import React from 'react'

const page = async({params}:{params:Promise<{title:string}>}) => {
 
const  {title}=await params;
 
const data=await getCoursesByCategory(title)



  return (
    <Topic data={data} subCategorySlug={title} />
  )
}

export default page