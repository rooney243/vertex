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

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "../ui/select"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

import { createLesson } from "@/actions/teacher/lesson/add-lesson"
import { useState } from "react"

export function AddLessonDialog({ idSection }: { idSection: string }) {

  const [open, setOpen] = useState(false)

  // 🔥 schema
  const schema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    type: z.string().min(1, "Type is required"),
  })

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      type: "lesson"
    }
  })

  const selectedType = watch("type")

  const onSubmit = async (data: {title:string , type:string}) => {
    await createLesson({
      title: data.title,
      idSection,
      type: data.type
    })

    reset()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>

      <DialogTrigger asChild>
        <Button variant="outline" className="basis-3/4">
          Add Lesson
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">

        <form onSubmit={handleSubmit(onSubmit)}>

          <DialogHeader>
            <DialogTitle>Add lesson</DialogTitle>
            <DialogDescription>
              Create a new lesson inside this section.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="space-y-4">

            {/* TITLE */}
            <Field>
              <FieldLabel>Title</FieldLabel>

              <Input
                placeholder="Lesson title"
                {...register("title")}
              />

              {errors.title && (
                <FieldError>
                  {errors.title.message}
                </FieldError>
              )}
            </Field>

            {/* TYPE */}
            <Field className="w-full max-w-48">
              <FieldLabel>Type</FieldLabel>

              <Select
                value={selectedType}
                onValueChange={(value) =>
                  setValue("type", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="lesson">Chapter</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>

              {errors.type && (
                <FieldError>
                  {errors.type.message}
                </FieldError>
              )}
            </Field>

          </FieldGroup>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit" disabled={isSubmitting}>
              Add Lesson
            </Button>
          </DialogFooter>

        </form>

      </DialogContent>
    </Dialog>
  )
}