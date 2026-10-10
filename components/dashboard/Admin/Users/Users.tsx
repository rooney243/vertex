import React from 'react'
import UsersTable from './UsersTable/UsersTable'


  
interface UsersPropsType{
 data:{
    data:{
        users:{ 
          id: string
          name: string
          email: string
          createdAt: string
          accountStatus: string
        }[]
        page:number
        totalPages:number
        }
    count:number
 }
}
const Users = ({data}:UsersPropsType) => {
  return (
    <div className='p-8'>
            <UsersTable data={data?.data}  />
    </div>
)
}

export default Users