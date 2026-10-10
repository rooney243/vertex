'use server'

import prisma from "@/lib/prisma";
import { getSection } from "../section/get-section";

export const getExam = async (lessonId:string) => {
  try {
    // 1. جيب معلومات الدرس الحالي (مشان نعرف السكشن والترتيب)
    const currentLesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { sectionId: true, order: true }
    });

    const sectionDetail=await getSection(currentLesson?.sectionId || '');
    
    if(!sectionDetail)
    {
      throw new Error("Section not found");

    }

    if (!currentLesson) {
      throw new Error("Lesson not found");

    }
    if (currentLesson.order == null) {
          throw new Error("Current lesson has no order");
    }
    // 2. ابحث عن أول (درس) بيجي بعد هاد الدرس
    const nextLesson = await prisma.lesson.findFirst({
      where: {
        sectionId: currentLesson.sectionId,
        order: { gt: currentLesson?.order }
      },
      orderBy: { order: 'asc' },
      select: { id: true, title: true,order:true ,sectionId:true,type:true}
    });

    // 3. ابحث عن أول (مشروع/Assignment) بيجي بعد هاد الدرس
    // const nextAssignment = await prisma.assignment.findFirst({
    //   where: {
    //     sectionId: currentLesson.sectionId,
    //     order: { gt: currentLesson.order }
    //   },
    //   orderBy: { order: 'asc' },
    //   select: { id: true, title: true ,sectionId:true, order:true}
    // });

    // 4. المفاضلة: مين أقرب واحد بالترتيب؟
    let finalNextItem = null;

     
 


      // إذا في اتنين، خد اللي الـ order تبعه أصغر
      
       if (nextLesson) {
      finalNextItem = { ...nextLesson ,type: nextLesson.type as "lesson" | "project" };
    } 
   
    // جلب الأسئلة كالعادة
    const questions = await prisma.question.findMany({
      where: { lessonId: lessonId },
      include: {
        answers: {
          select: { answerText: true, isCorrect: true }
        }
      }
    });

    return {
      NextItem: finalNextItem, // صار اسمه NextItem لأنه ممكن يكون أي شي
      questions: questions,
      currentLesson:currentLesson,
      courseId:sectionDetail?.courseId!
    };

  } catch (error) {
    console.error("Error fetching exam:", error);
    throw error;
  }
};