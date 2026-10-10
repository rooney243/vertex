import React from 'react'
import ReceptionTable from './ReceptionComponent/ReceptionTable/ReceptionTable';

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
    
const Reception = ({reception}:{reception:receptionType}) => {

  return (
    <div className='p-6'>
        <ReceptionTable data={reception} />
    </div>
  )
}

export default Reception