import { getWatchLesson } from '@/actions/lesson/get-watch-lesson';
import WatchLesson from '@/components/watch/WatchLesson/WatchLesson'
import React from 'react'

const page = async({ params }: { params: Promise<{idSection:string,idLesson:string}> }) => {

const {idLesson}=await  params
const lesson=await getWatchLesson(idLesson)
const isEnrolled=!!lesson.isEnrolled


  return (
    <div>
      
      <WatchLesson isEnrolled={isEnrolled} lesson={lesson} />

    </div>
  )
}

export default page
