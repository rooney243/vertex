'use server'

import prisma from "@/lib/prisma"


interface dataToAddType{
    description:string
    primaryButtonLink:string
    secondaryButtonLink:string
    primaryButtonText:string
    secondaryButtonText:string
    title:string
    imageUrl:string
}

export const addHero=async(dataAddHero:dataToAddType)=>{



const addHero=await prisma.hero.create({
    data:{
        
        ...dataAddHero
    }
})

return addHero
}