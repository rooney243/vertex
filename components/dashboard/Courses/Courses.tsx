import CourseSearch from "./CourseSearch"
import CategoryTabs from "./CategoryTabs"
import CourseSort from "./CourseSort"
import CourseGrid from "./CourseGrid"
import CoursePagination from "./CoursePagination"


interface coursesPropsType{
  courses:{
    totalCourses:number
    page:number
    totalPages:number
    courses:{
  id: string
  title: string
  subtitle: string
  price: number | null
  image: string | null
  averageRating: number
  enrollmentCount: number
  tags: {
    id: string
    title: string
  }[]
  instructor: {
    id: string
    name: string
    image: string | null
  }
}[]
  }
  categories:{
id:string
title:string
}[]
filters:{
  subCategories:{
    id:string
    title:string
  }[]
  tags:{
    id:string
    title:string
  }[]
  hasFreeCourses:boolean
  hasPaidCourses:boolean
}
}

export default function Courses({courses,categories,filters}:coursesPropsType) {

  
  
  return (
    <div className="flex min-h-screen flex-col space-y-8">
      <CourseSearch />

      <div className=" p-4">

        <div className="flex min-h-0 flex-col">
          <CategoryTabs tabs={categories}  filters={filters} />

          <div className="  flex-1 space-y-6 overflow-y-scroll">
            <CourseSort totalCourses={courses?.totalCourses} />
            <CourseGrid courses={courses?.courses}  />
            <CoursePagination page={courses?.page} totalPages={courses?.totalPages}  />
          </div>
        </div>
      </div>
    </div>
  )
}