'use server'
import { addActivityLog } from "@/actions/activitylog/add-activitylog";
import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";

// interface Option {
//   id: number | string
//   text: string
//   isCorrect: boolean
// }

// interface QuestionData {
//   id?: string
//   text: string
//   options: Option[]
// }

interface dataType{
  id:string
  // examData:[QuestionData]
examData:QuestionData[]
}

interface Option {
  id: number | string
  answerText: string
  isCorrect: boolean
}

interface QuestionData {
  id?: string
  questionText: string
  answers: Option[]
}


export const updateExam = async (data:dataType) => {

const session=await getSession()

if(!session)
{
  throw new Error('sign in please')
}

  const { id, examData } = data; // id هو معرف الدرس (lessonId)

  try {
    const operations = examData.map((questionItem) => {
      // ملاحظة: إذا كان السؤال جديد ماله ID ببريزما، رح نستخدم upsert
      // بس للسهولة، رح نفترض إنك عم تعمل تحديث لأسئلة موجودة أصلاً
      return prisma.question.update({
        where: {
          // هون لازم يكون عندك questionId جاي من الفرونت إند
          id: questionItem.id 
        },
        data: {
          questionText: questionItem.questionText,
          answers: {
            // 1. نمسح كل الأجوبة القديمة التابعة لهذا السؤال
            deleteMany: {}, 
            // 2. ننشئ الأجوبة الجديدة اللي بعتها المدرس
            create: questionItem.answers.map((opt) => ({
              answerText: opt.answerText,
              isCorrect: opt.isCorrect,
            }))
          }
        }
      });
    });

    await Promise.all(operations);


const lesson = await prisma.lesson.findUnique({
      where: { id },
      select: { title: true }
    });

if(!lesson)
{
  throw new Error('no lesson found')
}

           await addActivityLog({
                    adminId:session?.user.id,
                    itemId:id,
                    itemTitle:lesson?.title,
                    action:'updated',
                    details:`updated  exam`,
                    itemType:'exam',
                    
            })

            

    return { success: true };

  } catch (error) {
    console.error("Error updating exam:", error);
    throw error;
  }
};
