'use server'

import prisma from "@/lib/prisma"

export const getHero=async()=>{

const getHero=await prisma.hero.findFirst()

return {
    id:getHero?.id ?? '',
    imageUrl:getHero?.imageUrl ?? '',
    title:getHero?.title ?? '',
    description:getHero?.description ?? '',
    primaryButtonLink:getHero?.primaryButtonLink ?? '',
    primaryButtonText:getHero?.primaryButtonText ?? '',
    secondaryButtonLink:getHero?.secondaryButtonLink ?? '',
    secondaryButtonText:getHero?.secondaryButtonText ?? '',
}

}