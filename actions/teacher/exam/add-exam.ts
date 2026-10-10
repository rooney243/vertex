'use server'
import { addActivityLog } from "@/actions/activitylog/add-activitylog";
import { getSession } from "@/actions/session/get-session";
import prisma from "@/lib/prisma";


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






export const createExam = async (data:dataType) => {
  const session=await getSession()
if(!session)
{throw new Error('sign in ')}

  const { id, examData } = data;

  try {
    // رح نستخدم Promise.all عشان ننفذ كل العمليات سوا ونكسب وقت
    const operations = examData.map((question) => {
      return  prisma.question.create({
        data: {
          questionText: question.questionText,
          lesson: {
            connect: { id }
          },
          // هون "السحر": منخزن الخيارات فوراً مع السؤال
          answers: {
            create: question.answers.map((opt) => ({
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
    {throw new Error('no lesson found')}

      await addActivityLog({
                    adminId:session?.user.id,
                    itemId:id,
                    itemTitle:lesson?.title,
                    action:'created',
                    details:`created  exam`,
                    itemType:'exam',
                    
            })

            
    

    return { success: true };
    
  } catch (error) {
    console.error("Error creating exam:", error);
    throw error;
  }
};

