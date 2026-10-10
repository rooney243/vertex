"use client"

import { useForm } from "react-hook-form"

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
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addTag } from "@/actions/admin/tag/add-tag"

type TagForm = {
  title: string
}

export function AddTagDialog() {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm<TagForm>()

  const onSubmit = async(data: TagForm) => {

    await addTag(data?.title)

    reset()
  }

  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Add Tag</Button>
        </DialogTrigger>


        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Add tag</DialogTitle>

            <DialogDescription>
              Create a new tag to organize your courses.
            </DialogDescription>
          </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)}>

          <Field>
            <Label htmlFor="title">Title</Label>

            <Input
              id="title"
              placeholder="e.g. JavaScript"
              {...register("title")}
            />
          </Field>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit">
              Add tag
            </Button>

          </DialogFooter>
      </form>

        </DialogContent>

    </Dialog>
  )
}