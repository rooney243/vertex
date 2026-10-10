'use server'
import prisma from "@/lib/prisma";
import { uploadFileLocally } from "@/lib/uploadFileLocally";


interface userDataType{
    userId:string,
    image?:File
    name?:string
}
export const editProfile=async({userData}:{userData:userDataType})=>{

    const {userId,...editedData}=userData

    let imageUrl
        if (editedData.image ) {
            const uploadedPath = await uploadFileLocally(editedData.image, 'userImage');
            imageUrl = uploadedPath;
        }


await prisma.user.update({
        where:{
        id:userId
    },
    data:{
        ...editedData,
        image:imageUrl
    }

})}
