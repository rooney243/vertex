'use server'
import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";

export const getChannel = async (name:string,limit:number,page:number ) => {

const data = await getSession();

const userId=data?.user.id

    
    
    if (!userId) return null;
    
    const channel=  await prisma.instructor.findFirst({
        where: { userId: userId },
        select:{
            id:true,
            bio:true,
            courses:{
                take:limit,
                where:{
                    title:{
                        contains:name,
                        mode:'insensitive'
                    }
                },
                skip:(page-1)*limit

            },
            specialization:true,
            user:true
        },

    });

const total=await prisma.course.count({
    where:{
        instructor:{
            userId:userId
        }
    }
})

const totalPages=Math.ceil(Number(total)/limit)

const categories=await prisma.category.findMany({

    include:{
        subCategories:true
    }
})

if(!channel)
{
    throw new Error('no channel found')
}

if(!channel.user)
{
    throw new Error('no user found')
}
const tags=await prisma.tag.findMany()

    const returnedData={
        user:channel.user!,
        data:{
            courses:channel.courses.map(course=>({
                ...course, 
                price:course.price ?? 0    
            })),
            total,
            page,
            limit,
            totalPages
        },
                instructor:{
            id:channel.id,
            bio:channel.bio,
            specialization:channel.specialization
        },
        categories:categories ?? [],
        tags:tags ?? []
    }


    
return returnedData


}
