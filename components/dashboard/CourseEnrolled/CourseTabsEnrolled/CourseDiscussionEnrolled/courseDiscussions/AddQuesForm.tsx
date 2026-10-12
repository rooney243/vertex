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

  const { slug } = useParams<{ slug: string }>()

  const [quesTitle, setQuesTitle] = useState('')
  const [quesContent, setQuesContent] = useState('')

  const [image, setImage] = useState<File | null>(null)

  const SubmitQuestion = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const addQues = {
      idCourse: slug,
      title: quesTitle,
      content: quesContent,
      imageUrl: image
    }

    await addDiscusQues(addQues)
  }

  return (
    <>
      <form id="ques-form-id" onSubmit={SubmitQuestion} className="hidden" />

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full sm:w-auto">
            Add Question
          </Button>
        </DialogTrigger>

        <DialogContent className="w-[calc(100%-2rem)] max-w-sm sm:max-w-sm rounded-lg">

          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">
              Add question
            </DialogTitle>

            <DialogDescription className="text-sm leading-relaxed">
              Add question you have trouble with
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="min-w-0">

            <Field>
              <Label htmlFor="ques-1">title</Label>

              <Input
                id="ques-1"
                form="ques-form-id"
                name="questionTitle"
                type="text"
                className="w-full"
                onChange={(e) => setQuesTitle(e.target.value)}
              />
            </Field>

            <Field>
              <Label htmlFor="ques-2">content</Label>

              <Input
                id="ques-2"
                form="ques-form-id"
                name="questionContent"
                type="text"
                className="w-full"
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
                className="w-full min-w-0"
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setImage(e.target.files?.[0] ?? null)
                }
              />
            </Field>

          </FieldGroup>

          <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">

            <DialogClose asChild>
              <Button
                type="button"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="submit"
              form="ques-form-id"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Save changes
            </Button>

          </DialogFooter>

        </DialogContent>
      </Dialog>
    </>
  )
}