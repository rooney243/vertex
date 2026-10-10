import React from 'react'
import TeacherTable from './TeacherTable/TeacherTable'

const Teacher = ({data}:{data:{
  totalPages: number;
    teachers: {  bio:string,
    cvFile:string,
    id:string,
    image:string,
    name:string,
    email:string,
    accountStatus:string
    specialization:string | null,
    }[];}}) => {
  return (
    <div className=' p-6'>

        <TeacherTable data={data || ''}/>
    </div>
  )
}

export default Teacher