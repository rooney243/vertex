import { getTopCoursesTable } from '@/actions/admin/Analytics/getTopCoursesTable'
import Analytics from '@/components/dashboard/Admin/Analytics/Analytics'
import React from 'react'

const page = async({
  searchParams,
}: {
  searchParams: Promise<{
    [key: string]: string 
  }>
})  => {

const params=await searchParams;


const page :string= params?.page || '1' ;
const limit = Number(params?.limit)||5;
const sort = params?.sort||'enroll';
const search=params?.search




  const Coursedata = await getTopCoursesTable(Number(page), limit,sort,search);


  return (
    <>
        <Analytics  Coursedata={Coursedata} />
    </>
  )
}

export default page