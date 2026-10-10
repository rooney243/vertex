'use server'

import prisma from "@/lib/prisma"


export const getRatedCourses=async()=>{

const courses=await prisma.course.findMany({
take:10,
orderBy:{
    enrollments:{

    }
},
select:{
    id:true,
    image:true,
    price:true,
    title:true,
    subtitle:true,
    instructor:{
        select:{
            id:true,
            user:{
            select:{
                image:true,
                name:true,
            }
            }
        }
    }
}
})


return courses


} 