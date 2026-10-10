'use client'
import { submitReview } from "@/actions/admin/reception/review-dispatcher";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { File } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface dataType{
    cvFile:string
    bio:string
    id:string
    image:string
    name:string
    specialization:string | null
    title:string
    type:string
    instructorId:string
  }


export function ReceptionDialog({data}:{data:dataType}) {


  const [review,setReview]=useState('');

    const sendData=async(approvalStatus:string,review:string)=>{

        await submitReview(
                data?.type as "course" | "lesson" | "upgrade" | "project",
                data.id,
                approvalStatus as "APPROVED" | "REJECTED" ,
                data?.instructorId,
                review
                )
      
        

    }

  return (
    <Dialog>
  <DialogTrigger asChild>
    <Button variant="ghost" size="sm">View Details</Button>
  </DialogTrigger>
  
  {/* أضفنا max-w-lg للتأكد من تناسق العرض على كل الشاشات */}
  <DialogContent >
    
    <DialogHeader>
      <DialogTitle >
        {data?.title }
      </DialogTitle>
      {/* الـ Description مهم للـ Accessibility وبشيل أي تحذير بالكونسول */}
      <DialogDescription>
        Review the profile information below before making a decision.
      </DialogDescription>
    </DialogHeader>

    {/* قسم البيانات الشخصية - تم تحسين التباعد */}
    <div className="flex items-center gap-4 bg-muted/40 p-3 rounded-lg border">
      {data?.image &&<Image
        src={data?.image}
        alt={data.name}
        height={100}
        width={100}
        className="w-14 h-14 rounded-full object-cover border-2 border-background shadow-sm"
      />}
      <div className="space-y-1">
        <h2 className="font-semibold text-base leading-none">
          {data.name}
        </h2>
        <p className="text-sm text-muted-foreground">
          {data.specialization}
        </p>
      </div>
    </div>

    {/* قسم الـ Bio مع تفاصيل ناعمة */}
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-foreground/80">
        Bio
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed bg-background p-3 rounded-md border border-dashed">
        {data.bio}
      </p>
    </div>

    {/* زر الـ CV - تم نقله ليكون بجانب البيانات أو كـ Link مخصص بدلاً من أخذ مساحة ضخمة */}
    <Button asChild variant="outline" size="sm" className="gap-2" >
      <Link href={data?.cvFile} target="_blank" rel="noreferrer">
        <File/>
        View Attached CV
      </Link>
    </Button>

    <Separator />

    {/* قسم الملاحظات - الآن أصبح واضحاً */}
    <div className="space-y-2">
      <Label htmlFor="notes" className="text-sm font-medium">
        Reviewer Notes <span className="text-muted-foreground text-xs">(Optional)</span>
      </Label>
      <Textarea 
        id="notes"
        onChange={(e)=>{setReview(e.target.value)}}
        placeholder="Add any feedback or reason for rejection/approval here..." 
        className="resize-none min-h-/[80px] focus-visible:ring-1"
      />
    </div>
    
    {/* أزرار التحكم - تم توزيعها بشكل احترافي */}
    <DialogFooter >
      <Button 
        variant="destructive"
        onClick={() => { sendData('REJECTED',review) }}
      >
        Reject
      </Button>

      <Button
        variant="default" // التلقائي بيكون الزر الأساسي الملون
        onClick={() => { sendData('APPROVED',review) }}
      >
        Approve 
      </Button>
    </DialogFooter>

  </DialogContent>
</Dialog>
  )
}
