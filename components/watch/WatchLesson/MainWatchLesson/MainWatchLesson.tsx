'use client'
import React, { useState } from 'react'
import VideoLesson from './VideoLesson'
import AttachmentWatchLesson from './AttachmentWatchLesson'
import DescriptionLesson from './DescriptionLesson'



interface watchLessonPropsType{

  lesson:{
      id:string 
      description:string
      attachment:string
      videoURL:string
    }

    isEnrolled:boolean
}
const  MainWatchLesson = ({lesson,isEnrolled}:watchLessonPropsType) => {
  
  
  const [value,setValue]=  useState(false)
  return (
    <>
        <VideoLesson lesson={lesson} setValue={setValue} isEnrolled={isEnrolled}/>    
        <AttachmentWatchLesson  lessonId={lesson?.id} isEnrolled={isEnrolled} attachment={lesson?.attachment}  open={value} />   
        <DescriptionLesson description={lesson?.description} />
    </>
)
}

export default MainWatchLesson