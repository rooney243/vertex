'use server'
import prisma from "@/lib/prisma";

export const getSection = async (sectionId: string) => {

    // 1. جلب البيانات من قاعدة البيانات
    const section = await prisma.section.findFirst({
        where: {
            id: sectionId
        },
        include: {
            lessons: true,
            // Assignments: true
        },
    });

    // 2. حماية الكود: إذا لم يتم العثور على الـ section، اخرج فوراً لمنع الانهيار
    if (!section) {
        return null; 
    }

    // 3. تحويل الدروس وإضافة نوعها (الآن نحن متأكدون أن section موجود)
    const lessonsWithTag = section?.lessons.map(lesson => ({
        ...lesson,
         // استخدام as const للمساعدة في تلميحات الـ TypeScript
    }));

    // 4. تحويل الواجبات وإضافة نوعها (قمنا بتغيير اسم المتغير الداخلي إلى assignment لمنع اللخبطة)
    // const assignmentsWithTag = section.Assignments.map(assignment => ({
    //     ...assignment,
    //     type: 'assignment' as const
    // }));

    // 5. دمج المصفوفات وترتيبها بأمان
    // const combinedContent = [...lessonsWithTag, ...assignmentsWithTag].sort((a, b) => {
    //     return (a.order ?? 0) - (b.order ?? 0);
    // });

    // 6. تشكيل البيانات النهائية وإرجاعها
    const editSection = {
        courseId: section.courseId,
        id: section.id,
        title: section.title,
        description: section.description,
        // content: combinedContent
        order:section.order,
        content:lessonsWithTag
    };

    return editSection;
}