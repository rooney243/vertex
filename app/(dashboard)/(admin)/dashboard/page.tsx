import { getAdmin } from '@/actions/admin/dashboard/get-admin';
import Dashboard from '@/components/dashboard/Admin/Dashboard/Dashboard'
import React from 'react'


const page = async() => {



const data=await getAdmin()


  if (!data) {
    return <div>No data available yet.</div>
  }

  return (
    <>
    <Dashboard  data={data}/>
    </>
  )
}

export default page