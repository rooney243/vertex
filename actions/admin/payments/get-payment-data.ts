'use server'

import prisma from "@/lib/prisma"

export const getPaymentData=async( page: number,
  limit: number,
  sort?: string,
  search?: string)=>{

const paymentTable=await prisma.payment.findMany({
take:limit,
skip:(page-1)*limit,
    include:{
    enrollment:{
        include:{
            user:true,
            course:true
        }
    }
},
orderBy:{...(sort==='date'?  {paymentDate: 'desc'}:{})}

,
where:{
    enrollment:{
        user:{
            name:{
                contains:search,
                mode:'insensitive'
            }
        }
    }
}
})

const allPayments=await prisma.payment.count()
const totalPages = Math.ceil(allPayments / limit)

const data=paymentTable.map(payment=>({
    id:payment.id,
    userId:payment.enrollment.userId,
    studentName:payment.enrollment.user.name,
    studentEmail: payment.enrollment.user.email,
    courseName:payment.enrollment.course.title,
    courseId:payment.enrollment.courseId,
    paymentAmount:payment.paymentAmount,
    paymentStatus:payment.paymentStatus,
    paymentDate: new Date(payment.paymentDate).toLocaleDateString('en-GB'),
    enrollmentId: payment.enrollmentId,
}))


return { totalPages,take:page,limit,  data:data}
}
