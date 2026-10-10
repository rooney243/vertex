
'use client'

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle
} from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { ImageIcon } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import CourseStepActions from '../CourseStepActions'
import { useCourseStore } from '@/store/course-store'
import { CourseStatus } from '@prisma/client'


interface AdvancedInformationPropsType{
  initialData:{
    description?:string
    image?:string
    status?:CourseStatus
  }
 courseRequired:{
      description:boolean,
  image:boolean,
  category:boolean,
  tag:boolean,
  section:boolean,
  lesson:boolean,
  project:boolean,
  quiz:boolean,
  }
 
}
const AdvancedInformation = ({ initialData ,courseRequired}:AdvancedInformationPropsType) => {

const {courseId }=useCourseStore()

const isEditable = !initialData
  ? true
  : initialData.status === "DRAFT" ||
    initialData.status === "EDITING" ? false:true

  const [description, setDescription] = useState(
    initialData?.description || ''
  )

  const [image, setImage] = useState(
    initialData?.image || ''
  )

const [imageFile, setImageFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (file) {
      const objectUrl = URL.createObjectURL(file)
      setImage(objectUrl)
      setImageFile(file)
    }
  }

  return (
    <FieldSet>
      <FieldLegend>
        <FieldTitle className="text-2xl pb-5">
          Advanced Information
        </FieldTitle>
      </FieldLegend>

      <Separator />

      <FieldGroup className="py-8">
        <Field>
          <FieldLabel className="text-sm font-medium">
            Course Thumbnail
          </FieldLabel>

          <div className="flex items-center gap-6">
            <div className="relative flex items-center justify-center w-44 h-28 rounded-lg border bg-slate-50 overflow-hidden shrink-0">
              {image ? (
                <Image
                  src={image}
                  fill
                  alt="Course Thumbnail"
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center">
                  <ImageIcon className="w-10 h-10 text-slate-400" />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs text-slate-600 leading-relaxed">
                Upload your course Thumbnail here.{' '}
                <span className="font-semibold text-slate-800">
                  Important guidelines:
                </span>{' '}
                1200x800 pixels or 16:9 Ratio. Supported format:{' '}
                <span className="font-semibold text-slate-800">
                  .jpg, .jpeg, or .png
                </span>
              </p>

              <div className="flex items-center">
                <Button variant="secondary" size="sm" asChild>
                  <label>
                    Upload Image

                    <input
                      type="file"
                      className="hidden"
                      disabled={isEditable}
                      onChange={handleImageChange}
                      accept="image/png, image/jpeg, image/jpg"
                    />
                  </label>
                </Button>
              </div>
            </div>
          </div>

          {error && <FieldError>{error}</FieldError>}
        </Field>

        <Field>
          <FieldLabel>Description</FieldLabel>

          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Advanced Next.js Development"
            disabled={isEditable}
            className="bg-white resize-none"
            rows={12}
          />

          {error && <FieldError>{error}</FieldError>}
        </Field>
      </FieldGroup>

<CourseStepActions

  data={{
    id:courseId,
    description,
    image: imageFile ?? image,
  }}
  courseRequired={courseRequired}
/>
    </FieldSet>
  )
}

export default AdvancedInformation