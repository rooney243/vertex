'use client'
import { DataTable } from '@/components/dashboard/DataTable/data-table'
import { Button } from '@/components/ui/button'
import { PlusCircle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { columns } from './Columns'

interface coursesTableType{
    platform:{ name: string; 
      id: string; 
       description: string | null; 
       logoURL: string; 
       timezone: string | null; 
       defaultCurrency: string ;
        defaultLanguage: string;
         contactEmail: string; } | null

  channel:{
        user:{
  id:string 
  name:string
  email:string
  image?:string | null 
  role:string 
  emailVerified: boolean;
  createdAt: Date; 
  updatedAt: Date; 
  accountStatus: string; 
}
instructor:{
    id:string
    bio:string
    specialization:string | null
}
        data:{
            courses:{
            
  id: string
  title: string
  price: number
  status: string
          

            }[]
            total:number
            page:number
            limit:number
            totalPages:number
        }
        categories:{id:string , title:string}[]
        tags:{id:string, title:string}[]
    }
}



const CoursesTable = ({platform,channel}:coursesTableType) => {

if(!platform)
{
  return(<>no platform</>)
}

  return (

    <DataTable columns={columns(platform)} data={channel?.data?.courses ?? []} 
    totalPages={channel?.data?.totalPages}
actions={
  <Button asChild>
    <Link href="/add-course">
      <PlusCircle size={18} />
      New Course
    </Link>
  </Button>
}/>
  )
}

export default CoursesTable