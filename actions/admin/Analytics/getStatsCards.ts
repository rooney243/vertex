import prisma from "@/lib/prisma";

export const getStatsCards = async () => {

    const totalUsers=await prisma.user.count({
        where:{
            accountStatus:'ACTIVE',
            role:{
                in:['user','teacher']
            }
        }
    })

    const totalPurchases=await prisma.payment.count(
        {
            where:{
                paymentStatus:'PAID'
            }
        }
    )

    const totalRevenue=await prisma.payment.aggregate({
        _sum: {
            paymentAmount: true
        },
        where:{
            paymentStatus:'PAID'
        }

    });

    const totalCourses=await prisma.course.count();





    return { totalUsers, totalRevenue:totalRevenue._sum.paymentAmount || 0 , totalCourses,totalPurchases:totalPurchases};
}