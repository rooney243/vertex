'use client'
import { submitReview } from '@/actions/admin/reception/review-dispatcher'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useParams } from 'next/navigation'
import React, { useState } from 'react'

const RejectedForm = () => {

const { id } = useParams<{ id: string }>()

    const [reason,setReason]=useState('')



    const handleRejectSubmit=async()=>{
        // export const reviewCourseSubmission=async(id,status :string, courseId:string,review:string)=>{

          await submitReview('course','','REJECTED',id,reason)
            
    }
  return (
<Dialog>

<DialogTrigger asChild>
     <Button 
    variant="outline" size="sm" className="text-red-600 hover:text-red-600">
        Rejected
    </Button>
  </DialogTrigger>
<DialogContent onInteractOutside={(e) => e.preventDefault()} className="sm:max-w-/[525px]">
  
  {/* 1. رأس النافذة */}
  
  <DialogHeader>
    <DialogTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
       Reject Course Request
    </DialogTitle>
    <DialogDescription className="text-sm text-gray-500 mt-1">
      Provide feedback to the instructor. Tell them exactly what needs to be fixed so they can resubmit the course.
    </DialogDescription>
  </DialogHeader>

  {/* 2. جسم النافذة (الفورم ومكان التعليق) */}
  <div className="grid gap-2 py-4">
    {/* ليبل صغير فوق مربع النص */}
    <Label htmlFor="reject-reason" className="text-xs font-medium text-gray-500 uppercase tracking-wider">
      Rejection Reason / Feedback
    </Label>
    
    {/* مربع النص المخصص للتعليق */}
    <Textarea
      id="reject-reason"
      value={reason}
      onChange={(e) => setReason(e.target.value)}
      className="min-h-/[120px] resize-none focus-visible:ring-red-500 text-sm leading-relaxed"
    />
    
    {/* تنبيه ذكي صغير تحت المربع */}
    <p className="text-[11px] text-amber-600 bg-amber-50 p-2 rounded border border-amber-100 mt-1">
      * Note: This comment will be visible to the instructor on their dashboard.
    </p>
  </div>

  {/* 3. أسفل النافذة (الأزرار) */}
  <DialogFooter className="gap-2 sm:gap-0">
<DialogClose asChild>
        <Button 
      variant="ghost" 
      className="text-gray-500 hover:bg-gray-100"
    >
      Cancel
    </Button>

    </DialogClose>    
    <Button 
      onClick={handleRejectSubmit} 
      disabled={!reason.trim()} 
      className="bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-100"
    >
      Confirm Rejection
    </Button>
  </DialogFooter>

</DialogContent>

</Dialog>
)
}

export default RejectedForm