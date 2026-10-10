'use client'

import React, { useState } from 'react'
import { Pencil } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { updateLesson } from '@/actions/teacher/lesson/edit-lesson'
import { formSchema } from '../../../chapterValidationSchema'
import { useRouter } from 'next/navigation'

const EditChapterTitle = ({
  initialData,
}: {
  initialData: {
    title: string
    id: string
  }
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(initialData.title)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const toggleEdit = () => {
    setError('')
    setIsEditing((prev) => !prev)
  }

  const router = useRouter()

  const handleSave = async () => {
    const titleValidate = formSchema.shape.title.safeParse(title)

    if (!titleValidate.success) {
      setError(
        titleValidate.error.issues[0]?.message || 'Invalid title'
      )
      return
    }

    try {
      setIsLoading(true)
      setError('')

      await updateLesson({
        id: initialData.id,
        title,
      })

      setIsEditing(false)
      router.refresh()
    } catch (err) {
      console.error(err)
      setError('Failed to update title. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle className="text-lg text-card-foreground">
            Chapter Title
          </CardTitle>

          <CardDescription className="mt-1">
            Choose a clear and descriptive title for this chapter.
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
              Edit title
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent>
        {!isEditing ? (
          <div className="flex min-h-22.5 items-center rounded-xl border border-border bg-muted p-4">
            <p className="text-lg font-semibold text-foreground">
              {title}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-y-4">
            <Input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)

                if (error) {
                  setError('')
                }
              }}
              placeholder="e.g. Advanced Next.js Development"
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
                disabled={!title.trim() || isLoading}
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

export default EditChapterTitle