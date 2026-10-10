import { getLesson } from '@/actions/teacher/lesson/get-lesson';
import Assignment from '@/components/Assignment/Assignment'
import React from 'react'

const page = async ({ params }: { params: Promise<{ assignmentId: string }> }) => {
  
  const { assignmentId } = await params;
  
  const assignment = await getLesson(assignmentId);


  return (
    <div className="container mx-auto p-4">

       <Assignment projectData={assignment} />
    </div>
  )
}

export default page;