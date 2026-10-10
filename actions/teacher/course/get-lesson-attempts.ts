'use server'

import prisma from "@/lib/prisma";

export const getLessonAttempts=async(sectionId:string)=>{



const data=await prisma.section.findFirst({
    where:{
        id:sectionId
    },
    include:{
        lessons:{
            select:{
                id:true,
                title:true,
                order:true,
                StudentProgresses:{
                    select:{attempts:true},

                }
            }
        }
    }

})


// const returnedData={
//     id:data?.id,
//     lessons:data?.lessons.map(i=>
//     {
//         return(
//             {
//                 id:i.StudentProgress.
//             }
//         )
//     }
//     )
// }

return data

    // return 'hello world!'
}

