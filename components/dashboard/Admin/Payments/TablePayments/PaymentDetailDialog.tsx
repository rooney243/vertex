"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type Payment = {
  id: string
  studentName: string
  studentEmail: string
  courseName: string
  paymentAmount: number
  paymentStatus: string
  paymentDate: string
  enrollmentId: string
}

interface PaymentDetailsDialogProps {
  payment: Payment 
}

const PaymentDetailsDialog = ({
  payment,

}: PaymentDetailsDialogProps) => {

  return (
    <Dialog >
<DialogTrigger asChild>
    <Button variant="outline">
      View Detail
    </Button>
  </DialogTrigger>
      <DialogContent >
        <DialogHeader>
          <DialogTitle>Payment Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-5">

          {/* Payment */}
          <div className="space-y-3">
            <h3 className="font-semibold">Payment Information</h3>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Payment ID</p>
                <p className="font-medium break-all">{payment.id}</p>
              </div>

              <div>
                <p className="text-muted-foreground">Status</p>
                <p className="font-medium">
                  {payment.paymentStatus}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">Amount</p>
                <p className="font-medium">
                  ${payment.paymentAmount}
                </p>
              </div>

              <div>
                <p className="text-muted-foreground">Payment Date</p>
                <p className="font-medium">
                  {payment.paymentDate}
                </p>
              </div>
            </div>
          </div>

          {/* Student */}
          <div className="space-y-3">
            <h3 className="font-semibold">Student</h3>

            <div className="text-sm">
              <p className="font-medium">{payment.studentName}</p>
              <p className="text-muted-foreground">
                {payment.studentEmail}
              </p>
            </div>
          </div>

          {/* Course */}
          <div className="space-y-3">
            <h3 className="font-semibold">Course</h3>

            <p className="text-sm font-medium">
              {payment.courseName}
            </p>
          </div>

          {/* Enrollment */}
          <div className="space-y-3">
            <h3 className="font-semibold">Enrollment</h3>

            <p className="text-sm break-all">
              {payment.enrollmentId}
            </p>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  )
}

export default PaymentDetailsDialog