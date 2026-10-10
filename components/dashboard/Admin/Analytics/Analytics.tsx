import PopularCategories from "./PopularCategories/PopularCategories"
import PopularCourses from "./PopularCourses/PopularCourses"
import RevenueGrowth from "./RevenueGrowth/RevenueGrowth"
import TopCoursesTable from "./TopCoursesTable/TopCoursesTable"
import UserGrowth from "./UserGrowth/UserGrowth"



interface courseDataType{
 total: number
      page:number
      limit:number
      totalPages:number
      
      courses:{
      id: string
      title: string
      ReviewCounts: number
      TotalPayments: number
      avarageRating: number
      totalEnrollment: number
      }[]
     
}

const Analytics = async ({Coursedata}:{Coursedata:courseDataType}) => {
  return (
    <div className="w-full min-w-0  p-4 sm:p-6 lg:p-8">
      <div className="flex  w-full min-w-0 flex-col gap-10">

        <section className="w-full min-w-0">
            
          <TopCoursesTable Coursedata={Coursedata}  />
        </section>


        <section className="grid w-full min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">
          <PopularCategories />
          <PopularCourses />
        </section>


          <section className=" w-full ">
             <UserGrowth />
          </section>

        <section className=" w-full" >
          <RevenueGrowth />
        </section>



      </div>
    </div>
  )
}
export default Analytics