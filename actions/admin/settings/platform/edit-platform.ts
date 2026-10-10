'use server'

import prisma from "@/lib/prisma"
import { uploadFileLocally } from "@/lib/uploadFileLocally";
import { addPlatform } from "./add-platform";

interface platformDataType{
    id:string
    name:string
    description:string
    contactEmail:string
    defaultLanguage:string
    defaultCurrency:string
    timezone:string
    logoImg:File | string
}
export const editPlatform=async(updatedPlatformData:platformDataType)=>{

    const { id,name,description,contactEmail,defaultLanguage,defaultCurrency,timezone,logoImg } = updatedPlatformData

let logoURL :string

if(logoImg instanceof File)
{
   const url= await uploadFileLocally(logoImg,'imagePlatform')
   logoURL=url
}else{
    logoURL=logoImg
}



const platform=await prisma.platform.count()


if(platform > 0)
{

const edit=await prisma.platform.update({
    data:{
name,description,contactEmail,defaultLanguage,defaultCurrency,timezone,
logoURL
},
    where:{
        id
    }
})

return edit

}
else{
  const platform=  await addPlatform({id,name,description,contactEmail,defaultLanguage,defaultCurrency,timezone,logoURL})

return platform
}

}