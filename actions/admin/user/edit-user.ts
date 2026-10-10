'use server'

import prisma from "@/lib/prisma"


interface editedDataType{
    id:string,
    accountStatus:'ACTIVE' | 'BANNED',
}
export const editUser=async(editedData:editedDataType)=>{

    const {id , ...updatedData}=editedData

    await prisma.user.update({
        where:{
            id
        },
        data:{
            ...updatedData
        }
    })

    

}