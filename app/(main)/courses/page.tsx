import { getCategories } from '@/actions/courses/get-categories'
import { getCourses } from '@/actions/courses/get-courses'
import { getFilters } from '@/actions/courses/get-filters'
import Courses from '@/components/dashboard/Courses/Courses'
import { toArray } from '@/lib/toArray'
import React from 'react'

const page = async({searchParams}:{searchParams:Record<string,"price" | "rating" | "enrolled">}) => {



const searchParam=await searchParams

const categoryId= searchParam.category


const filters=await getFilters(categoryId)
const sort=searchParam.sort
const page=searchParam.page ?? '1'
const query=searchParam.query ?? ''

const selectedSubCategories = toArray( searchParam.subCategory)
const selectedTags = toArray(searchParam.tag)
const selectedPrices = toArray(searchParam.price)

const categories=await getCategories()
const courses = await getCourses(
  query,
  sort,
  Number(page),
  2,
  categoryId,
  {
    subCategories: selectedSubCategories,
    tags: selectedTags,
    prices: selectedPrices,
  }
)

return (
    <Courses filters={filters} courses={courses} categories={categories} />
  )
}

export default page