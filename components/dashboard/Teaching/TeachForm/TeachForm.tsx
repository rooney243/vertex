"use client"

import React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { SubmitHandler, useForm } from "react-hook-form"
import z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { addInstructor } from "@/actions/admin/instructor/add-instructor"
import { toast } from "sonner"

const schema = z.object({
  fullName: z.string().trim().min(2, { message: "Full name is required" }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "Please enter a valid email address" }),
  specialization: z
    .string()
    .trim()
    .min(2, { message: "Specialization is required" }),
  bio: z
    .string()
    .trim()
    .min(10, { message: "Please add a short bio with at least 10 characters" }),
  cvFile: z
    .any()
    .refine((fileList) => fileList?.length > 0, "Please upload your CV"),
})

type TeachFormValues = z.infer<typeof schema>

const TeachForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TeachFormValues>({
    resolver: zodResolver(schema),
  })

  const onSubmit: SubmitHandler<TeachFormValues> = async (userData) => {
    try {
      const formData = new FormData()

      formData.append("fullName", userData.fullName)
      formData.append("email", userData.email)
      formData.append("specialization", userData.specialization)
      formData.append("bio", userData.bio)

      if (userData.cvFile && userData.cvFile[0]) {
        formData.append("cvFile", userData.cvFile[0])
      }

      const result = await addInstructor(formData)

      if (result.success) {
        toast.success("Application submitted successfully!", {
          position: "bottom-right",
        })
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    }
  }

  return (
    <section className="min-h-screen bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Card className="overflow-hidden border-border bg-card shadow-lg">
          <CardHeader className="border-b border-border">
            <div className="mb-3 inline-flex w-fit rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Teaching Application
            </div>

            <CardTitle className="text-2xl font-bold text-card-foreground">
              Apply as an Instructor
            </CardTitle>

            <CardDescription className="text-sm leading-6">
              Fill in your basic information and upload your CV to complete your
              application.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Field>
                <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
                <Input
                  id="fullName"
                  {...register("fullName")}
                  placeholder="Enter your full name"
                  className="h-11"
                />
                {errors.fullName && (
                  <FieldError>{errors.fullName.message}</FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="email">Email Address</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="name@example.com"
                  className="h-11"
                />
                {errors.email && (
                  <FieldError>{errors.email.message}</FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="specialization">
                  Specialization
                </FieldLabel>

                <FieldDescription>
                  What subject or field do you specialize in?
                </FieldDescription>

                <Input
                  id="specialization"
                  {...register("specialization")}
                  placeholder="e.g. Web Development"
                  className="h-11"
                />

                {errors.specialization && (
                  <FieldError>
                    {errors.specialization.message}
                  </FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="bio">Short Bio</FieldLabel>

                <FieldDescription>
                  Tell us a little about your teaching background.
                </FieldDescription>

                <Textarea
                  id="bio"
                  {...register("bio")}
                  placeholder="For example: I have experience teaching programming and simplifying concepts for beginners."
                  className="min-h-28"
                />

                {errors.bio && (
                  <FieldError>{errors.bio.message}</FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="cv">Upload CV</FieldLabel>

                <FieldDescription>
                  Accepted formats: PDF, DOC, DOCX.
                </FieldDescription>

                <Input
                  id="cv"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  {...register("cvFile")}
                  className="h-11 pt-2"
                />

                {errors.cvFile && (
                  <FieldError>
                    {errors.cvFile.message as string}
                  </FieldError>
                )}
              </Field>

              <div className="rounded-xl border border-border bg-muted p-4 text-sm leading-6 text-muted-foreground">
                Your information will be used to review your application and
                contact you if needed.
              </div>

              <div className="flex justify-end gap-2 border-t border-border pt-4">
                <Button type="reset" variant="outline">
                  Reset
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default TeachForm