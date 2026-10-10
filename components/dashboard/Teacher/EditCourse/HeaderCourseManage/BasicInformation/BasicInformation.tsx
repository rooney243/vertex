'use client'

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import CourseStepActions from '../CourseStepActions'


// import { createCourseSchema } from '../../CourseValidationSchema'
type Subcategory = {
  id: string
  title: string
  categoryId: string
  description: string | null
  slug: string
}

type Category = {
  id: string
  title: string
  subCategories: Subcategory[]
}

type Tag = {
  id: string
  title: string
}

type Props = {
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
  ,
  initialData?: {
    status?:string
    title?: string
    subtitle?: string
    allTag?: Tag[]
    tags?: {id:string , title:string}[]
    allCategory?: Category[]
    category?: {
      id: string
      subCategory?: {
        id: string
      }
    }
  }
}

const BasicInformation = ({ initialData ,courseRequired}: Props) => {



  
  const [title, setTitle] = useState(initialData?.title || '')
  const [subTitle, setSubTitle] = useState(initialData?.subtitle || '')
  const [error, setError] = useState('')

// state
const [selectedTags, setSelectedTags] = useState<string[]>(
  initialData?.tags?.map((tag) => tag.id) || []
)

  const [selectedCategoryId, setSelectedCategoryId] = useState(
    initialData?.category?.id || ''
  )

  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState(
    initialData?.category?.subCategory?.id || ''
  )

  const selectedCategory = initialData?.allCategory?.find(
    (category) => category.id === selectedCategoryId
  )

  const subcategories = selectedCategory?.subCategories ?? []
const isEditable = !initialData
  ? true
  : initialData.status === "DRAFT" ||
    initialData.status === "EDITING" ?false :true


    console.log(isEditable);
        console.log(initialData);
    console.log(!initialData
  ? true
  : initialData.status === "DRAFT" ||
    initialData.status === "EDITING");
    
  return (
    <FieldSet>
      <FieldLegend>
        <FieldTitle className="text-2xl pb-5">
          Basic Information
        </FieldTitle>
      </FieldLegend>

      <Separator />

      <FieldGroup className="py-8 space-y-6">
        {/* Title */}
        <Field>
          <FieldLabel>Title</FieldLabel>

          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Advanced Next.js Development"
            disabled={  isEditable}
            className="bg-white"
          />

          {error && <FieldError>{error}</FieldError>}
        </Field>

        {/* Sub Title */}
        <Field>
          <FieldLabel>Sub Title</FieldLabel>

          <Input
            value={subTitle}
            onChange={(e) => setSubTitle(e.target.value)}
            
            disabled={isEditable}
            placeholder="e.g. Master modern web architecture"
            className="bg-white"
          />

          {error && <FieldError>{error}</FieldError>}
        </Field>

        {/* Category & Subcategory */}
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel>Category</FieldLabel>

            <Select
              value={selectedCategoryId}
              onValueChange={(value) => {
                setSelectedCategoryId(value)
                setSelectedSubcategoryId('')
              }}

              disabled={  isEditable}
            >
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>

              <SelectContent>
                {initialData?.allCategory?.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field>
            <FieldLabel>Subcategory</FieldLabel>

            <Select
              value={selectedSubcategoryId}
              onValueChange={setSelectedSubcategoryId}
              disabled={!selectedCategoryId  || isEditable }
              
            >
              <SelectTrigger className="bg-white">
                <SelectValue placeholder="Select subcategory" />
              </SelectTrigger>

              <SelectContent>
                {subcategories.map((subcategory) => (
                  <SelectItem
                    key={subcategory.id}
                    value={subcategory.id}
                  >
                    {subcategory.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        {/* Tags */}
        <Field>
          <FieldLabel>Course Tags</FieldLabel>

          <p className="text-xs text-muted-foreground mb-3">
            Select the relevant tags for your course from the list below:
          </p>

          <div className="flex flex-wrap gap-2">
  
            {initialData?.allTag?.map((tag) => {
      const isSelected = selectedTags.includes(tag.id)

      return (
        <button
          key={tag.id}
          type="button"
          disabled={isEditable}

          onClick={() => {
            if (isSelected) {
              setSelectedTags(
                selectedTags.filter((id) => id !== tag.id)
              )
            } else {
              setSelectedTags([
                ...selectedTags,
                tag.id,
              ])
            }
          }}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
            isSelected
              ? "bg-orange-600 text-white border-orange-600 shadow-sm"
              : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
          }`}
        >
          {tag.title}
        </button>
      )
    })}
          </div>
        </Field>
      </FieldGroup>

<CourseStepActions
  data={{
    title,
    subtitle: subTitle,
    categoryId: selectedCategoryId,
    subCategoryId: selectedSubcategoryId,
    tags: selectedTags,
  }}

  courseRequired={courseRequired}
/>
    </FieldSet>
  )
}

export default BasicInformation