"use client";

import InstructorHeader from "./InstructorHeader/InstructorHeader";
import InstructorInfo from "./InstructorInfo";
import InstructorCourses from "./InstructorCourses/InstructorCourses";


interface TeacherByIdPropsType{
  instructor:{
    image:string
  name:string
  email:string
  accountStatus:"ACTIVE" |"DISABLE"
  cvFile:string
  createdAt:Date
  aprrovalDate:Date
    bio:string 
    specialization:string | null
    courseCount:number
    data:{
      courses:{
          id: string
    title: string
    image: string | null
    description: string | null
    price: number | null
    status: string
    publishedAt:Date | null
    _count: {
      enrollments: number
    }
      }[]
      page:number
      totalPages:number
    }
  }
  platform:{
timezone:string | null
} | null;
}

export default function TeacherById({ instructor ,platform}:TeacherByIdPropsType) {
  
  return (
    <div className="space-y-3 p-4">

      {/* HEADER */}
      <InstructorHeader
       instructor={instructor}
       timezone={platform?.timezone ?? ''}
      />

      {/* INFO */}
      <InstructorInfo
        bio={instructor.bio}
        specialization={instructor.specialization}
        courseCount={instructor.courseCount}
      />

    

        <InstructorCourses data={instructor.data} platform={platform}/>

    </div>
  );
}