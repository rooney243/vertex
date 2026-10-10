'use server'

import prisma from "@/lib/prisma";


interface subCatgoryType{ id: string; title: string }

export const editSubCategory = async (subCategoryData:subCatgoryType ) => {  

const editSubCat=await prisma.subCategory.update({
data:{
  title: subCategoryData.title
},
  where:{
    id:subCategoryData?.id      
    }
})

return editSubCat
}
