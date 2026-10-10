import React from 'react'
import { columns } from "./Columns"
import { DataTable } from '@/components/dashboard/DataTable/data-table';
import { SelectDemo } from './SelectDemo';


interface usersTablePropsType{
  data:{
    users:{ 
      id: string
  name: string
  email: string
  createdAt: string
  accountStatus: string}[]
    page:number
    totalPages:number
  }
}
const UsersTable = ({data}:usersTablePropsType) => {


  
  return (
    <>

        <DataTable  columns={columns} totalPages={data?.totalPages} data={data?.users} actions={<SelectDemo/>} />

    </>
  )
}

export default UsersTable