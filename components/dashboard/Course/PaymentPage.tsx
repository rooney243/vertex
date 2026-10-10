'use client'

import React from 'react'
import { Check, CreditCard, LockKeyhole } from 'lucide-react'
import { toast } from 'sonner'
import { createEnroll } from '@/actions/enrollment/add-enrollment'
import { addPayment } from '@/actions/payment/add-payment'
import { useRouter } from 'next/navigation'
import { formatCurrency } from '@/lib/formatCurrency'
import Image from 'next/image'
interface PaymentPageProps {
  slug: string
  platform:{ name: string; id: string; description: string | null; logoURL: string; timezone: string | null; defaultCurrency: string ; defaultLanguage: string; contactEmail: string; } | null
  course:{
    price:number
    title:string
    image:string
  }

}

const PaymentPage = ({ slug,course , platform }: PaymentPageProps) => {

const router=useRouter()

    const EnrollSubmit = async () => {
      const enrollStudent = await createEnroll(slug)
      if(!enrollStudent)
      {
        return ;
      }

      const payment =await addPayment(slug,enrollStudent.id!)

if(payment.status==='PAID')
{

    if (enrollStudent.status) {
      toast.success(enrollStudent.message, {
        position: 'bottom-right',
      })


// this musst be reserved 69

      router.replace(`/CourseEnrolled/${slug}`)
    } else {
      toast.error(enrollStudent.message, {
        position: 'bottom-right',
      })
    }

}
else{
  toast.error('something wrong happend in paying ', {
        position: 'bottom-right',
      })
}
    }

  return (
    <main className="min-h-[calc(100vh-80px)] bg-muted/30 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8">
          <h1 className="text-2xl font-bold">
            Complete your enrollment
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Review your course and complete the payment.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">

          {/* Payment */}
          <section className="rounded-xl border bg-background p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <CreditCard className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-semibold">
                  Payment method
                </h2>

                <p className="text-sm text-muted-foreground">
                  Secure payment
                </p>
              </div>
            </div>

            <div className="rounded-lg border p-4">
              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                  <CreditCard className="h-5 w-5" />
                </div>

                <div>
                  <p className="font-medium">
                    Credit / Debit Card
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Visa, Mastercard and other supported cards
                  </p>
                </div>

              </div>
            </div>

            <div className="mt-6 space-y-3">

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-600" />
                Secure checkout
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-600" />
                Instant access after enrollment
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-600" />
                Lifetime access to the course
              </div>

            </div>

            <button
              type="button"
              onClick={EnrollSubmit}
              className="mt-8 w-full rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Complete Payment
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <LockKeyhole className="h-3.5 w-3.5" />
              Your payment information is secure
            </div>

          </section>

          {/* Order Summary */}
          <aside className="h-fit rounded-xl border bg-background p-6 shadow-sm">

            <h2 className="text-lg font-semibold">
              Order summary
            </h2>

            <div className="mt-6 flex gap-4">

              <div className="h-fit w-fit shrink-0 rounded-lg bg-muted" >
                <Image src={course?.image} height={100} width={100} alt={course?.title} />
              </div>
              <div>
                <h3 className="font-medium">
                  {course?.title}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  Online course
                </p>
              </div>

            </div>

            <div className="my-6 border-t" />

            <div className="space-y-3 text-sm">

              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Course price
                </span>

                <span>{formatCurrency(course?.price,platform?.defaultCurrency ?? '')}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Discount
                </span>

                <span>{formatCurrency(0,platform?.defaultCurrency ?? '')}</span>
              </div>

            </div>

            <div className="my-6 border-t" />

            <div className="flex items-center justify-between">
              <span className="font-semibold">
                Total
              </span>

              <span className="text-xl font-bold">
              {formatCurrency(course?.price,platform?.defaultCurrency ?? '')}
              </span>
            </div>

          </aside>

        </div>
      </div>
    </main>
  )
}

export default PaymentPage