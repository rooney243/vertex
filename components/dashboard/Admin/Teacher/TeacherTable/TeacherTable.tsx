import React from 'react'
import { DataTable } from '@/components/dashboard/DataTable/data-table'
import { columns } from "./Columns"
import { SelectDemo } from './SelectDemo';


interface teacherTablePropsType{
  data:{
    totalPages:number
  teachers:{  bio:string,
    cvFile:string,
    id:string,
    image:string,
    name:string,
    email:string,
    accountStatus:string
    specialization:string | null,
    }[]

  },

}
const TeacherTable = ({data}:teacherTablePropsType) => {

  
  return (
    <div>

      <DataTable columns={columns} totalPages={data?.totalPages} data={data?.teachers} actions={<SelectDemo/>} />
    </div>
  )

}

export default TeacherTable