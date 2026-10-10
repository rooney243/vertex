'use server'

import prisma from "@/lib/prisma";
import { uploadFileLocally } from "@/lib/uploadFileLocally";

export const updateSubmission = async (submissionData: any) => {
    // 1. تفكيك البيانات القادمة من الفورم
    const { id, grade, feedBack, fileURL } = submissionData;

    // 2. تجهيز كائن التحديث بالبيانات الأساسية
    const dataToUpdate: { grade?: string; feedBack?: string; fileURL?: string } = {
        grade,
        feedBack,
    };

    // 3. التحقق من الملف: ارفع الملف أولاً ثم أضف المسار للكائن
    if (fileURL instanceof File && fileURL.size > 0) {
        // نرفع الملف للمجلد المخصص (مثلاً feedbackFiles)
        const uploadedPath = await uploadFileLocally(fileURL, 'feedbackFiles');
        dataToUpdate.fileURL = uploadedPath;
    }

    // 4. تنفيذ عملية التحديث في الداتابيز
    const updatedSubmission = await prisma.submission.update({
        where: {
            id: id,
        },
        data: {
            ...dataToUpdate,
        },
    });

    
    return updatedSubmission;
};
