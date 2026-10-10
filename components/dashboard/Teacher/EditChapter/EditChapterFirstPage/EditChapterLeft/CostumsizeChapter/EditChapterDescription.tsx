'use client'

import { useState } from 'react'
import { Pencil } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

import { updateLesson } from '@/actions/teacher/lesson/edit-lesson'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { formSchema } from '../../../chapterValidationSchema'
import { useRouter } from 'next/navigation'

interface EditChapterDescriptionProps {
  initialData: {
    id: string
    description: string | null
  }
}

const EditChapterDescription = ({
  initialData,
}: EditChapterDescriptionProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [description, setDescription] = useState(
    initialData.description || ''
  )
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  const toggleEdit = () => {
    setError('')
    setIsEditing((prev) => !prev)
  }

  const handleSave = async () => {
    const descriptionValidate =
      formSchema.shape.description.safeParse(description)

    if (!descriptionValidate.success) {
      setError(
        descriptionValidate.error.issues[0]?.message ||
          'Invalid description'
      )
      return
    }

    try {
      setIsLoading(true)
      setError('')

      await updateLesson({
        id: initialData.id,
        description,
      })

      router.refresh()

      setIsEditing(false)
    } catch (error) {
      console.error('Something went wrong', error)
      setError('Failed to update description')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex justify-between">
        <div>
          <CardTitle className="text-lg text-card-foreground">
            Chapter Description
          </CardTitle>

          <CardDescription className="mt-2">
            Add a short description for this Chapter.
          </CardDescription>
        </div>

        <Button
          onClick={toggleEdit}
          variant="ghost"
          size="sm"
          className="flex items-center gap-2"
        >
          {isEditing ? (
            <>Cancel</>
          ) : (
            <>
              <Pencil className="h-4 w-4" />
              Edit description
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent>
        {!isEditing ? (
          <div className="min-h-35 rounded-xl border border-border bg-muted p-4">
            <p
              className={cn(
                'text-sm leading-7 text-muted-foreground',
                !description && 'italic text-muted-foreground/70'
              )}
            >
              {description || 'No description provided'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <Textarea
              value={description}
              onChange={(e) => {
                setDescription(e.target.value)

                if (error) {
                  setError('')
                }
              }}
              placeholder="e.g. This chapter covers advanced concepts and practical examples..."
              className="min-h-37.5 resize-none"
              disabled={isLoading}
            />

            {error && (
              <p className="text-sm font-medium text-destructive">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleEdit}
                disabled={isLoading}
              >
                Cancel
              </Button>

              <Button
                onClick={handleSave}
                size="sm"
                disabled={!description.trim() || isLoading}
              >
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default EditChapterDescription