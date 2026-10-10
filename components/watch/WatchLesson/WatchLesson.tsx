import React from 'react'
import { SidebarTrigger } from '../../ui/sidebar'
import MainWatchLesson from './MainWatchLesson/MainWatchLesson';


interface watchLessonPropsType{
  lesson:{
    data:{
      id:string 
      description:string 
      attachment:string 
      videoURL:string
    }
  }
  isEnrolled:boolean
}
const WatchLesson = ({lesson,isEnrolled}:watchLessonPropsType) => {
  
  return (
      <>
    <SidebarTrigger className="m-2" />

    <MainWatchLesson lesson={lesson?.data} isEnrolled={isEnrolled} />
      </>
  )
}

export default WatchLesson
