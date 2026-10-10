'use server'
import { addActivityLog } from "@/actions/activitylog/add-activitylog";
import { getSession } from "@/actions/session/get-session";
import { getStudentProgress } from "@/actions/studentprogress/get-student-progress";
import { deleteFileLocally } from "@/lib/deleteFileLocally";
import prisma from "@/lib/prisma";
import { hideLesson } from "./hide-lesson";

export const deleteLesson=async(idLesson:string,type:string)=>{
const session=await getSession()

const progress=await prisma.studentProgress.count({
    where:{
        lessonId:idLesson
    }
})

let title=null


if(progress===0)
{
    const deletedLesson=await prisma.lesson.delete({
        where:{
            id:idLesson
        },select:{
            title:true,
            videoURL:true,
            attachment:true,

        }

    })

            if (deletedLesson?.videoURL) {
                    deleteFileLocally(deletedLesson.videoURL);
            }

            if (deletedLesson?.attachment) {
                    deleteFileLocally(deletedLesson.attachment);
            }
            title=deletedLesson.title

}
else{
        const deletelllesoon= await hideLesson(idLesson)
title=deletelllesoon.title
}
    
      const addToHistory    =   await addActivityLog({
                adminId:session?.user.id,
                itemId:idLesson,
                itemTitle:title,
                action:'deleted',
                details:`deleted ${type}`,
                itemType:type,
                
        })
     
        

    return true
}
