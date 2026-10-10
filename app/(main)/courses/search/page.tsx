// 'use client'
 
import { getPlatform } from '@/actions/admin/settings/platform/get-platform';
import { getCourses } from '@/actions/course/get-courses';
// import { BreadcrumbBasic } from '@/components/search/BreadcrumpBasic';
import Filter from '@/components/dashboard/search/Filter';
import ItemList from '@/components/dashboard/search/ItemList';
// import { ToggleGroupSpacing } from '@/components/search/ToggleGroupSpacing';
const Page = async ({searchParams}:{searchParams:Record<string,string>}) => {
  
  const params = await searchParams;

    const {tagId}=await searchParams
    const {sort}=await searchParams



    const courses=await getCourses(params.query,tagId,sort)

  const platform=await getPlatform()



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
    
    <Filter tags={courses?.tags}/>
    <ItemList courses={courses?.courses} platform={platform}/>
  </>
  
  )
}

export default Page