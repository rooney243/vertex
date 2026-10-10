'use server'

import prisma from "@/lib/prisma"

export const getTags=async(search:string,page:string,limit:number)=>{
 
    const tags=await prisma.tag.findMany(
{
take:Number(limit),
skip:(Number(page)-1)*limit,
    where:{
        title:{
            contains:search,
            mode:"insensitive"
        }
    },
    include:{
        _count:{
            select:{
                tags:true
            }
        }
    }
}


    )

const totalTags=await prisma.tag.count()


    const retrunedTags=tags.flatMap(tag=>({id:tag.id,title:tag.title,courses:tag?._count?.tags}))
    return {tags:retrunedTags , page,limit, totalPages:Math.ceil(totalTags/limit)}
}