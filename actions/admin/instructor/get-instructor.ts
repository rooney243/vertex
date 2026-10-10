'use server'
import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";

export const getInstructor = async () => {

const data = await getSession();

const userId=data?.user.id

    
    
    if (!userId) return null;
    
    const channel=  await prisma.instructor.findFirst({
        where: { userId: userId },
        select:{
            id:true,
            bio:true,
            courses:true,
            specialization:true,
            user:true
        }

    });

const categories=await prisma.category.findMany({

    include:{
        subCategories:true
    }
})

    const returnedData={
        user:channel?.user,
        courses:channel?.courses,
        instructor:{
            id:channel?.id,
            bio:channel?.bio,
            specialization:channel?.specialization
        },
        categories:categories

    }
return returnedData


}
