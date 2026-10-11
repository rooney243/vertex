// 'use client'
 
import { getPlatform } from '@/actions/admin/settings/platform/get-platform';
import { getCategories } from '@/actions/courses/get-categories';
import { getCourses } from '@/actions/courses/get-courses';
import { getFilters } from '@/actions/courses/get-filters';
// import { BreadcrumbBasic } from '@/components/search/BreadcrumpBasic';
import Courses from '@/components/dashboard/Courses/Courses'
import { toArray } from '@/lib/toArray';
// import { ToggleGroupSpacing } from '@/components/search/ToggleGroupSpacing';
const Page = async ({searchParams}:{searchParams:Record<string,string>}) => {
  
  const params = await searchParams;


const searchParam=await searchParams

const categoryId= searchParam.category


const filters=await getFilters(categoryId)
const sort=searchParam.sort as "price" | "rating" | "enrolled"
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


console.log(params.query);

    // const courses=await getCourses(params.query,tagId,sort)

  // const platform=await getPlatform()



    if (!courses.courses?.length) {
  return (
    <div className="flex min-h-100 flex-col items-center justify-center text-center">
      <h2 className="text-xl font-semibold">
        No courses found
      </h2>

      <p className="mt-2 text-sm text-muted-foreground">
        We couldn&apos;t find any courses matching your search or filters.
      </p>
    </div>
  );
}


  return (
<>
    {/* <div> {param.q} </div> */}
    {/* <BreadcrumbBasic/> */}
    <Courses courses={courses} categories={categories}  filters={filters}/>
    {/* <Filter tags={courses?.tags}/>
    <ItemList courses={courses?.courses} platform={platform}/> */}
  </>
  
  )
}

export default Page