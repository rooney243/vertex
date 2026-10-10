'use server'

import prisma from "@/lib/prisma";

export const getUser = async (userId: string) => {
    
    const user = await prisma.user.findFirst({
        where: {
            id: userId
        },
        include: {
            enrollments: {
                include: {
                    course: {
                        select: {
                            id: true,
                            title: true,
                            image: true,
                        }
                    },
                }
            },
        }
    });

if (!user) {
  throw new Error("User not found")
}

    const progressPromises = (user.enrollments || []).map((enrollment) => {
        
        const totalCountPromise = prisma.lesson.count({
            where: {
                section: {
                    courseId: enrollment.courseId,
                },
            },
        });

        const completedCountPromise = prisma.studentProgress.count({
            where: {
                enrollmentId: enrollment.id,
                // isCompleted: true
            },
        });

            if (!enrollment.course.image) {
            throw new Error("Course image not found")
            }
        
            return Promise.all([totalCountPromise, completedCountPromise]).then(
            ([totalLessons, completedLessons]) => {
                const percentage = totalLessons > 0 
                    ? Math.round((completedLessons / totalLessons) * 100) 
                    : 0;

                return {
                    enrollmentId: enrollment.id,
                    totalLessons,
                    completedLessons,
                    percentage,
                };
            }
        );
    });

    const progressResults = await Promise.all(progressPromises);

    const enrollmentsWithProgress = user.enrollments.map((enrollment) => {
        const matchingProgress = progressResults.find(p => p.enrollmentId === enrollment.id);
        
        return {
            ...enrollment,
             course: {
                ...enrollment.course,
                image: enrollment.course.image!,
            },
            totalLessons: matchingProgress?.totalLessons || 0,
            completedLessons: matchingProgress?.completedLessons || 0,
            progress: matchingProgress?.percentage || 0, // النسبة المئوية جاهزة للـ Progress Bar
        };
    });

    return {
        ...user,
        role: user.role ?? "STUDENT",
        enrollments: enrollmentsWithProgress
    };
}