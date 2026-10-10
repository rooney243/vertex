'use server'

import prisma from "@/lib/prisma"


export const getPopularCourses=async()=>{

const courses=await prisma.course.findMany({
take:10,
orderBy:{
    enrollments:{
              _count: 'desc',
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
},
where:{
status:'PUBLISHED'
}
})

return courses



} 