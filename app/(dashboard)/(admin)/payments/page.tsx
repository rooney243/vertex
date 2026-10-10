import { getPaymentData } from '@/actions/admin/payments/get-payment-data'
// import { getPayments } from '@/actions/admin/payments/get-payments'
import Payments from '@/components/dashboard/Admin/Payments/Payments'
import React from 'react'

type SearchParams = Promise<{ [key: string]: string  }>

const page = async({searchParams}:{  searchParams: SearchParams}) => {

  const searchParam=await searchParams

const page=searchParam.page ?? 1
const search=searchParam.search ?? ''




const paymentsData=await getPaymentData(Number(page),5,'',search)

// const payments=await getPayments()





  return (
    <>
            <Payments data={paymentsData}/>
    </>
)
}

export default page