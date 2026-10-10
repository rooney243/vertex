import { columns } from "./Columns"
import { DataTable } from "@/components/dashboard/DataTable/data-table"
import SelectSort from "./SelectSort"


interface courseDataType{
 total: number
      page:number
      limit:number
      totalPages:number
      
      courses:{
       id: string
  title: string
  avarageRating: number

    TotalPayments: number
    ReviewCounts: number

    totalEnrollment: number
      }[]
     
}


export default async function DemoPage({Coursedata}:{Coursedata:courseDataType}) {

  

  return (
    <div className="container mx-auto ">
        <div>
            <h2 className="text-lg font-semibold mb-4">Top Courses Table</h2>
      <p className="text-sm text-muted-foreground mb-4">
        This table displays the top courses based on their performance and popularity.
      </p>
      
        </div>
      <DataTable 
      columns={columns} 

      // page={Coursedata?.page}
      totalPages={Coursedata?.totalPages}
      data={Coursedata?.courses}
       actions={<SelectSort/>} />
    </div>
  )
}