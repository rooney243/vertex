'use server'
import prisma from "@/lib/prisma";

export const getDashboardStats = async () => {

  const startOfMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  );

  const [
    growthPercentage,
    totalSales,
    salesNumber,
    totalStudents,
    studentCountMonth,
    activeCoursesCount,
    pendingCoursesCount,
    teacherCount,
    pendingUpgradedToTeacher,
    payments
  ] = await Promise.all([

    currentSales(),

    prisma.payment.aggregate({
      _sum: {
        paymentAmount: true,
      },
      where:{
        paymentStatus:'PAID'
      }
    }),

    prisma.payment.count(

    ),

    prisma.enrollment.count({
      where:{
        status:'Enrolled'
      }
    }),

    prisma.enrollment.count({
      where: {
        enrollmentDate: {
          gte: startOfMonth,
        },
      },
    }),

    prisma.course.count({
      where: {
        status: "PUBLISHED",
      },
    }),

    prisma.course.count({
      where: {
        status: "PENDING",
      },
    }),

    prisma.user.count({
      where: {
        role: "teacher",
      },
    }),

    prisma.instructor.count({
      where: {
        approvalStatus: "PENDING",
      },
    }),

    prisma.payment.findMany({
      where:{
        paymentStatus:'PAID'
      }
    })

  ]);


const totalPayments=payments.reduce((totalPayment,payment)=>{
return totalPayment+=((payment.paymentAmount*payment.platformFeeRate)/100)
},0)


  return {
    growthPercentage,
    totalSales: totalSales._sum.paymentAmount || 0,
    toalPlatformEarnings:totalPayments,
    salesNumber,
    totalStudents,
    studentCountMonth,
    activeCoursesCount,
    pendingCoursesCount,
    teacherCount,
    pendingUpgradedToTeacher,
  };
};




const currentSales=async()=>{

// بداية الشهر الحالي
const startOfCurrentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

// بداية الشهر الماضي
const startOfLastMonth = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1);

// نهاية الشهر الماضي (هي نفسها بداية الشهر الحالي)
const endOfLastMonth = startOfCurrentMonth;


// 1. حساب أرباح الشهر الحالي
const currentMonthStats = await prisma.payment.aggregate({
  _sum: { paymentAmount: true },
  where: {
    paymentDate: {
      gte: startOfCurrentMonth, // أكبر من أو يساوي بداية الشهر الحالي
    },
    paymentStatus: 'PAID', // تأكد إنك بتحسب بس العمليات الناجحة
  },
});

// 2. حساب أرباح الشهر الماضي
const lastMonthStats = await prisma.payment.aggregate({
  _sum: { paymentAmount: true },
  where: {
    paymentDate: {
      gte: startOfLastMonth,
      lt: endOfLastMonth, // أصغر من بداية الشهر الحالي (يعني ضمن الشهر الماضي)
    },
        paymentStatus: 'PAID',
  },
});

const currentTotal = currentMonthStats._sum.paymentAmount || 0;
const lastTotal = lastMonthStats._sum.paymentAmount || 0;

let growthPercentage = 0;
if (lastTotal > 0) {
  growthPercentage = ((currentTotal - lastTotal) / lastTotal) * 100;
} else if (currentTotal > 0) {
  growthPercentage = 100; // لو الشهر الماضي كان 0 وهلق صار فيه أرباح
}


return growthPercentage


}