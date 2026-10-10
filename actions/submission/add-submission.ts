'use server'

import { uploadFileLocally } from "@/lib/uploadFileLocally";
import { getSession } from "../session/get-session";
import prisma from "@/lib/prisma";
import { createStudentProgress } from "../studentprogress/add-student-progress";
import { getStudentProgress } from "../studentprogress/get-student-progress";


interface addSubmissionType{
          assignmentId:string
          file:File
          submissionDate: number
          lessonOrder:number
    
}
export const addSubmission = async (submissionData:addSubmissionType) => {

    const { file, assignmentId, lessonOrder, ...uploadedData } = submissionData;

    const session = await getSession();
    const userId = session?.user?.id;

    if (!userId) {
        throw new Error("User not authenticated");
    }

    // 1. جلب الـ enrollment
    const enrollment = await prisma.enrollment.findFirst({
        where: {
            userId,
            course: {
                sections: {
                    some: {
                        lessons: {
                            some: {
                                id: assignmentId
                            }
                        }
                    }
                }
            }
        },
        select: {
            id: true,
            courseId: true
        },
    });

    if (!enrollment) {
        throw new Error("Student is not enrolled in this course");
    }

    // 2. رفع الملف
    let finalPath = "";

    if (file instanceof File && file.size > 0) {
        finalPath = await uploadFileLocally(file, "submissionFiles");
    }

    // 3. جلب آخر submission لهذا الطالب لهذا المشروع
    const lastSubmission = await prisma.submission.findFirst({
        where: {
            enrollmentId: enrollment.id,
            lessonId: assignmentId,
        },
        orderBy: {
            submissionDate: "desc",
        },
    });

    let submission;

    // 4. إذا آخر submission موجود ولسا ما انصحح
    if (
        lastSubmission &&
        (lastSubmission.grade === null || lastSubmission.grade === "")
    ) {

        submission = await prisma.submission.update({
            where: {
                id: lastSubmission.id,
            },
            data: {
                ...uploadedData,
                fileURL: finalPath || lastSubmission.fileURL,
                submissionDate: new Date(),
            },
        });

    } else {

        // 5. ما في submission أو آخر واحد انصحح
        // → إنشاء submission جديد
        submission = await prisma.submission.create({
            data: {
                ...uploadedData,
                fileURL: finalPath,
                submissionDate: new Date(),

                enrollment: {
                    connect: {
                        id: enrollment.id,
                    },
                },

                lesson: {
                    connect: {
                        id: assignmentId,
                    },
                },
            },
        });
    }

    // 6. التقدم الدراسي
    const hasStudentProgress = await getStudentProgress({
        idCourse: enrollment.courseId,
        lessonId: assignmentId
    });

    if (!hasStudentProgress) {

        const nextLesson = await prisma.lesson.findFirst({
            where: {
                section: {
                    courseId: enrollment.courseId
                },
                order: {
                    equals: lessonOrder + 1
                }
            }
        });

        if(!nextLesson)
        {
            throw new Error('there is no next lesson')
        }

        await createStudentProgress({
            idCourse: enrollment.courseId,
            lessonId: assignmentId,
            isPassed: true,
            type: "project",
            NextlessonId: nextLesson?.id
        });
    }

    return submission;
}