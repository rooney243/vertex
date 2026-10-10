import React from 'react'
import InstructorStats from './InstructorStats'
import EnhancedBarChart from './EnhancedBarChart/EnhancedBarChart';
import { DataTable } from '../../DataTable/data-table';
import { columns } from './ReceptionAssignments/Columns';
import { SelectDemo } from './ReceptionAssignments/SelectDemo';

interface CourseDashboardPropsType{
 course:{
         id:string
  stats:{
    enrollmentsCount:number
    averageRatings:number
    totalEarnings:number
    
  }
  
  subimissions:{
    items:{
  id: string
  updatedAt: Date
  previousSubmissions: {
      fileURL:string
      feedBack:string
      grade:number
      submissionDate:Date
  }[]
  enrollment: {
    user?: {
      name: string
    }
    
  }
      fileURL:string
      feedBack:string
      grade:number
      submissionDate:Date}[]
    totalPages:number

  }
  SelectNotFilteredSubmissions:{
    lessonId:string
    lesson:{
      title:string
    }
  }[]

   charts:{

    sectionId:string
    title:string
    StudentProgresses:{
      attempts:number
    }[]
    
    order:number

  }[]
 }

}
const CourseDashboard = ({course}:CourseDashboardPropsType) => {

  
  return (
    <div >
        <InstructorStats idCourse={course?.id} stats={course?.stats}/>
        <EnhancedBarChart data={course.charts || ''}  />
        <div className='mx-8'>
          <DataTable columns={columns}
          data={course.subimissions?.items || []}
          totalPages={course?.subimissions?.totalPages}
        actions={       
    <SelectDemo
          key={course?.id}
          data={course.SelectNotFilteredSubmissions || []}
        />        } 
     />
        </div>
    </div>
  )
}

export default CourseDashboard