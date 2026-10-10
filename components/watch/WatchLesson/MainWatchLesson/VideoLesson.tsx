"use client";
import { useRef, useState } from "react";
import ReactPlayer from 'react-player'
import { toast } from "sonner";

import { Dispatch, SetStateAction } from "react";
interface videoLessonType{
  lesson:{
    videoURL:string
    
  }
  setValue:Dispatch<SetStateAction<boolean>>;
  isEnrolled:boolean
}
export default function VideoLesson ({lesson,setValue,isEnrolled}:videoLessonType)  {

  
  const videoRef = useRef<HTMLVideoElement | null>(null);
  // تخزين أبعد ثانية وصل لها الطالب
  const [watchedTime, setWatchedTime] = useState(0);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    // إذا كان الطالب عم يحضر بشكل طبيعي، نحدث الوقت اللي وصله
    if (video.currentTime > watchedTime) {
      // التأكد أن الزيادة منطقية (ليست قفزة كبيرة بالـ Seek)
      if (video.currentTime - watchedTime < 3) {
        setWatchedTime(video.currentTime);
      } else {
        // إذا حاول يسبق الفيديو، نرجعه لآخر ثانية شافها
        video.currentTime = watchedTime;
      }
    }
  };

  const handleSeeking = () => {
    const video = videoRef.current;
      if (!video) return;
    // إذا حاول يسحب الشريط لنقطة أكبر من اللي وصلها، منرجعه
    if (video.currentTime > watchedTime) {
      video.currentTime = watchedTime;
    }
  };

  return (
    <div className="relative max-w-4xl h-87.5 mx-auto">
      <ReactPlayer
        ref={videoRef}
src={lesson?.videoURL}  
 width="100%"
        height="100%"
       controls // الـ Pause والـ Play موجودين ضمن أزرار التحكم الافتراضية
        onTimeUpdate={handleTimeUpdate}
        onSeeking={handleSeeking}
         onEnded={() => {
          setValue(true)
         if(isEnrolled)
          toast.success("Congratulations! Lesson completed. Exam unlocked.");
        }}
        // لمنع خيارات إضافية قد تساعد على التلاعب
        controlsList="nodownload noplaybackrate" 
        disablePictureInPicture
        className="rounded-lg shadow-lg w-full"
      />
    </div>
  );
}

