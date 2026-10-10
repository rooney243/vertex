'use server'
import { addNotification } from "@/actions/notification/add-notification";
import { addRequest } from "@/actions/request/add-request";
import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";
import { uploadFileLocally } from "@/lib/uploadFileLocally";

export const addInstructor = async (formData: FormData) => {
    try {

        const bio = formData.get("bio") as string;

        const cvFile = formData.get("cvFile") as File;

      
        const session = await getSession();

        


        if (!session?.user?.id) return { success: false, error: "يجب تسجيل الدخول" };

        const cvPath = cvFile ? await uploadFileLocally(cvFile, 'cvs') : null;

        const specialization = formData.get("specialization") as string;
        

        if (!cvPath) return { success: false, error: "الملف مطلوب" };

        
        // 4. الإضافة لقاعدة البيانات (تأكد من مطابقة الـ Schema)
        const add = await prisma.instructor.create({
            data: {
                bio: bio,
                cvFile: cvPath,
                approvalStatus: 'PENDING', // قيمة افتراضية
                specialization,
                user: {
                    connect: {
                        id: session?.user?.id
                    }
                }
            },
            select:{
                id:true
            }
        });


        await addRequest('upgrade',add.id)

const admin =await prisma.user.findFirst({
    where:{
        role:'admin'
    }
})

if(admin!=null)
{
    await addNotification({
            title: "Upgrade Request ",
            message:"A request to become instructor check it",
            type:'INSTRUCTOR_REQUEST',
            link:`reception?status=pending&type=upgrade-requests`,
            userId:admin.id,
        })

}
    
        

        return { success: true, id: add.id };

    } catch (error) {
        console.error("خطأ أثناء الإضافة:", error);
        return { success: false, error: "حدث خطأ في الخادم" };
    }
}
