'use client'
import { addDiscusQues } from "@/actions/discussion/add-discussion-question"
import { Button } from "@/components/ui/button"
import type { ChangeEvent, FormEvent } from "react";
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
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useParams } from "next/navigation"
import { useState } from "react"

export function AddQuesForm() {

    const {slug}=useParams <{slug:string}> ()

    const [quesTitle, setQuesTitle] = useState('')
        const [quesContent, setQuesContent] = useState('')

  const [image, setImage] = useState <File | null> (null)

  const SubmitQuestion = async(e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const addQues={
        idCourse:slug,
        title:quesTitle,
        content:quesContent,
        imageUrl:image
    }
    await addDiscusQues(addQues)
    
  }

  return (
    <>
      {/* 1. الفورم وضعناه خارج الدايلوج تماماً وأعطيناه ID */}
      <form id="ques-form-id" onSubmit={SubmitQuestion} className="hidden" />

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Add Question</Button>
        </DialogTrigger>
        
        {/* 2. التنسيق هنا سيبقى 100% كما في التوثيق لأن العناصر أبناء مباشرة للـ DialogContent */}
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add question</DialogTitle>
            <DialogDescription>
              Add question you have trouble with
            </DialogDescription>
          </DialogHeader>
          
          <FieldGroup>
            <Field>
              <Label htmlFor="ques-1">title</Label>
              {/* 3. نربط الإدخال بالفورم عن طريق خاصية form */}
              <Input 
                id="ques-1" 
                form="ques-form-id" 
                name="questionTitle" 
                type="text" 
                onChange={(e) => setQuesTitle(e.target.value)}
              />
            </Field>
            <Field>
              <Label htmlFor="ques-1">content</Label>
              {/* 3. نربط الإدخال بالفورم عن طريق خاصية form */}
              <Input 
                id="ques-2" 
                form="ques-form-id" 
                name="questionContent" 
                type="text" 
                onChange={(e) => setQuesContent(e.target.value)}
              />
            </Field>
            <Field>
              <Label htmlFor="file-img">Image</Label>
              <Input 
                id="file-img" 
                form="ques-form-id" 
                name="image" 
                type="file" 
                onChange={(e:ChangeEvent<HTMLInputElement>) => setImage(e.target.files?.[0] ?? null )} 
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">Cancel</Button>
            </DialogClose>
            
            <Button type="submit" form="ques-form-id" variant="outline">
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}