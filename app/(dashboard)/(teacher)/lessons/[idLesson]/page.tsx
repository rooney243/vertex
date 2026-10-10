import { getLesson } from '@/actions/teacher/lesson/get-lesson';
import EditChapterPage from '@/components/dashboard/Teacher/EditChapter/EditChapterPage'
import React from 'react'

const page = async({params}:{params:{idLesson:string}}) => {
  const {idLesson}=await params;
const lesson=await getLesson(idLesson)

  return (
<>


<EditChapterPage lesson={lesson}/>
</>
  )
}

export default page