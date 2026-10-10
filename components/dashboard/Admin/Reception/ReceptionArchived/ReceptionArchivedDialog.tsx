'use client'
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import CourseArchived from "./CourseArchived";
import InstructorArchived from "./InstructorArchived";
import LessonArchived from "./LessonArchived";
import AssignmentArchived from "./AssignmentArchived";

interface ReceptionArchivedDialogPropsType{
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
    type:string
    bio:string 
    cvFile:string
     specialization:string
    price:string
    instructorId:string
     Attachments:{fileURL:string}[]
    createdAt:string
  }


   platform:{
    defaultCurrency:string
  } |null
  }


export default function ReceptionArchivedDialog({data,platform}:ReceptionArchivedDialogPropsType) {



  
  return (
    <Dialog >
  <DialogTrigger asChild>
    <Button variant="ghost" size="sm">View Details</Button>
  </DialogTrigger>
  
  {/* أضفنا max-w-lg للتأكد من تناسق العرض على كل الشاشات */}
 <DialogContent className="max-w-2xl  overflow-y-auto max-h-[580] ">
  
  <DialogHeader>
    <DialogTitle>{data?.title}</DialogTitle>

    <DialogDescription>
      Review the course details before making a decision.
    </DialogDescription>
  </DialogHeader>

  {/* Course Preview */}
  {data?.type==='course'&&   <CourseArchived data={data} platform={platform} />}

  {/* Instructor Preview */}
  
  {data?.type==='upgrade'&&   <InstructorArchived data={data} />}

  {data?.type==='lesson'&&   <LessonArchived data={data} />}

  {data?.type==='assignments'&&   <AssignmentArchived data={data} />}



  <div className="flex  border-black-500 py-3 border-y-2 gap-2 justify-between">
    <span className={`font-medium ${data?.respond?.status ==='REJECTED'?'text-red-500' :'text-green-500'}`}>
      {data?.respond?.status || "N/A"}
    </span>
    <span className=" text-muted-foreground">
      {data?.respond?.reason }
    </span>

  </div>


  {/* Actions */}

  <DialogFooter>
  
    <DialogClose asChild>
    <Button
    variant={'destructive'}
    >
      close
    </Button>
    </DialogClose>
  </DialogFooter>
</DialogContent>
</Dialog>
  )
}
