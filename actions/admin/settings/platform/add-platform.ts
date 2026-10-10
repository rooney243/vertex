'use server'

import prisma from "@/lib/prisma"

interface platformDataType{
    id:string
    name:string
    description:string
    contactEmail:string
    defaultLanguage:string
    defaultCurrency:string
    timezone:string
    logoURL:string
}

export const addPlatform=async(platformData:platformDataType)=>{

const {id,...dataPlatform}=platformData


const add =await prisma.platform.create({
    data:{

        ...dataPlatform

    },
})

return add
}