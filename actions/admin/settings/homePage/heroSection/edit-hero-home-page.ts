'use server'

import prisma from "@/lib/prisma"
import { uploadFileLocally } from "@/lib/uploadFileLocally"
import { addHero } from "./add-hero-home-page"

interface updatedDataProps{ 
          description:string
          primaryButtonLink:string
          secondaryButtonLink:string
            primaryButtonText:string
            secondaryButtonText:string
            title:string
            id:string
            imageUrl:string | File
            // image:string
        }
export const editHero=async(updatedData:updatedDataProps)=>{


    
      const  {       description,primaryButtonLink,secondaryButtonLink,
            primaryButtonText,secondaryButtonText,title,id
,imageUrl
        }=updatedData


let image: string;

if (imageUrl instanceof File) {
  const uploadedPath = await uploadFileLocally(
    imageUrl,
    "homepage/hero"
  );

  image = uploadedPath;
} else {
  image = imageUrl;
}



const heroCount=await prisma.hero.count()

if(heroCount>0)
{


    const editHero=await prisma.hero.update({
        data:{
            description,
            primaryButtonLink,
            secondaryButtonLink,
            primaryButtonText,
            secondaryButtonText,
            imageUrl:image,
            title,
                }
        ,where:{
                id
        }
    })


    return editHero

}
else{

  const addHeroo=await addHero( { description,
            primaryButtonLink,
            secondaryButtonLink,
            primaryButtonText,
            secondaryButtonText,
            imageUrl:image,
            title,})

return addHeroo

          }


}