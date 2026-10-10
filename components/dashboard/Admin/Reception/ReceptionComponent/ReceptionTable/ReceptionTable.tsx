import React from 'react'
import { DataTable } from '@/components/dashboard/DataTable/data-table'
import { columns } from "./Columns"
import { SelectDemo } from '../ReceptionHeader/SelectDemo'
import SelectStatus from '../ReceptionHeader/SelectStatus'
import { getPlatform } from '@/actions/admin/settings/platform/get-platform'

interface receptionType{
    page:number
      limit:number
      total:number
      totalPages:number
      items:
{
  id: string
  amount: number
  type: "lesson" | "course" | "all" | "assignments" | "upgrade"| "project"
  title: string
  date:string
  reqStatus:'archived' | 'all' | 'pending'
   data:{
     description:string
    subtitle:string
    id:string
    image:string
    name:string
    attachments:string
    respond:{
      reason:string,
      status:string
    }
    title:string
    type:"lesson" | "course" | "upgrade" | "project"| "assignments" ,
    bio:string 
    cvFile:string
     specialization:string
    price:string
    instructorId:string
     Attachments:{fileURL:string}[]
    createdAt:string

    reqId: string;
    approvalStatus: "APPROVED" | "REJECTED";
   
  }
     }[]
 }


const ReceptionTable = async({data}:{data:receptionType}) => {


const platform:{
name: string; 
id: string; 
description: string | null; 
defaultCurrency: string; 
logoURL: string; 
timezone: string | null; 
defaultLanguage: string; 
contactEmail: string;  } | null=await getPlatform()
  
   


  return (
    <div>
               
               <DataTable  totalPages={data?.totalPages} platform={platform} searchColumn='title' columns={columns} data={data?.items} 
               actions={<><SelectDemo/><SelectStatus/></>}/>


    </div>
  )

}

export default ReceptionTable