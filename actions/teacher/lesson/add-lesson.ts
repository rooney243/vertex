'use server'
import { addActivityLog } from "@/actions/activitylog/add-activitylog"
import { getSession } from "@/actions/session/get-session"
import prisma from "@/lib/prisma"
import { getSection } from "../section/get-section"

interface lessonDataTypes{
    title:string,
        idSection:string,
        type:string

}

export const createLesson =async(lessonData:lessonDataTypes)=>{


    const session=await getSession()
    if(!session)
    {
        throw new Error('please sign in again')
    }


    const {title,type,idSection}=lessonData

//find if the section is the first or not 
const isFirstSection=await getSection(idSection)

if(!isFirstSection)
{
    throw new Error('no section found')
}

let lesson=null

    const lastLesson = await prisma.lesson.findFirst({
            where: {
                sectionId:idSection,
            },
            orderBy: {
                order: "desc",
            },
        });

const nextOrder = (lastLesson?.order ?? 0) + 1;


if(isFirstSection?.order > 0){

     lesson=await prisma.lesson.create({
        data:{
                title,
                type,
                section:{
                        connect:{
                            id:idSection
                                }
                        },
                order:nextOrder

            },select:{
                id:true,
                title:true
            }

    }
)

}
else {

    if(type==='lesson'||type==='project'){

         lesson=await prisma.lesson.create({
        data:{
                title,
                type,
                accessAble:true,
                section:{
                        connect:{
                            id:idSection
                                }
                        },
                order:nextOrder
                        
            },select:{
                id:true,
                title:true
            }

    }
)



    }
else if(type==='project'){


    return;
}


    else {

        return ;
    }

}

// const add =await addRequest('lesson',lesson.id)
// you must add it when you make it published

 const addToHistory    =   await addActivityLog({
                adminId:session?.user.id,
                itemId:lesson?.id,
                itemTitle:lesson?.title,
                action:'created',
                details:`created ${lesson?.title} lesson`,
                itemType:type,
                
        })
     



}
