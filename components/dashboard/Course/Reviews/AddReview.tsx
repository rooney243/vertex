'use client'

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
  import StarRating from "./StarRating"
import { useState } from "react"
import { useParams } from "next/navigation"
import { addReview } from "@/actions/review/add-review"
import { toast } from "sonner"
export function AddReview() {
 
  const {slug}=useParams <{slug:string}>()
  const[comment,setComment]=useState('')
   const[rate,setRating]=useState(0)
 const submitRateHandler=async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
      

        const reviewData={
          idCourse:slug,
          review:{
          comment,rate
        }}

    const result=  await addReview(reviewData)
        
        if (!result.success) {
  toast.error(result.message)
  return
}

toast.success("Review added successfully")
    }
 
 
  return (
 
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Add Comment</Button>
  </DialogTrigger>

  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Add a review</DialogTitle>
      <DialogDescription>
        Rate this lesson and leave your comment.
      </DialogDescription>
    </DialogHeader>

    <form className="space-y-5" onSubmit={submitRateHandler}  >

      {/* ⭐ Star Rating */}
      <div className="space-y-2">
        <Label>Rating</Label>
        <StarRating setRating={setRating} />
      </div>

      {/* 💬 Comment */}
      <div className="space-y-2">
        <Label htmlFor="comment">Comment</Label>
        <Textarea
          id="comment"
          name="comment"
          onChange={(e)=>{setComment(e.target.value)}}
          placeholder="Write your comment here..."
          className="min-h-30"
        />
      </div>

      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <Button type="submit">Post review</Button>
      </DialogFooter>

    </form>
  </DialogContent>
</Dialog>
  )
}
