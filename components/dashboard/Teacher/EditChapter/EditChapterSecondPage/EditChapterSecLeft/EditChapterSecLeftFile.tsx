'use client'

import { useState } from 'react'
import {
  Pencil,
  PlusCircle,
  FileText,
  X,
  Upload,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useParams, useRouter } from 'next/navigation'
import { updateLesson } from '@/actions/teacher/lesson/edit-lesson'
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface EditChapterSecLeftFileProps {
  initialData: string | null
}

const EditChapterSecLeftFile = ({
  initialData,
}: EditChapterSecLeftFileProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [fileUrl, setFileUrl] = useState(initialData)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { idLesson } = useParams()
  const router = useRouter()

  const toggleEdit = () => {
    setError('')
    setIsEditing((prev) => !prev)
  }

  const handleFileUpload = async (
    uploadedFile: File | undefined
  ) => {
    if (!uploadedFile) {
      setError('Please select a file')
      return
    }

    try {
      setError('')
      setIsLoading(true)

      await updateLesson({
        id: idLesson as string,
        attachment: uploadedFile,
      })

      setFileUrl(uploadedFile.name)
      router.refresh()
      setIsEditing(false)
    } catch (error) {
      console.error('Upload failed:', error)

      setError('Failed to upload file. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-card-foreground">
          Lesson Attachment
        </CardTitle>

        <CardAction>
          <Button onClick={toggleEdit} variant="ghost">
            {isEditing ? (
              <>
                <X className="h-4 w-4" />
                Cancel
              </>
            ) : !fileUrl ? (
              <>
                <PlusCircle className="h-4 w-4" />
                Add file
              </>
            ) : (
              <>
                <Pencil className="h-4 w-4" />
                Edit file
              </>
            )}
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        {!isEditing &&
          (!fileUrl ? (
            <div className="flex h-20 items-center justify-center rounded-md border border-border bg-muted">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          ) : (
            <div className="flex items-center rounded-md border border-primary/20 bg-primary/10 p-3 text-primary">
              <FileText className="mr-2 h-4 w-4" />

              <p className="truncate text-xs">
                {fileUrl}
              </p>
            </div>
          ))}

        {isEditing && (
          <div className="flex h-40 flex-col items-center justify-center rounded-md border-2 border-dashed border-border bg-muted">
            <div className="p-6 text-center">
              <Upload className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />

              <p className="text-xs text-muted-foreground">
                Upload PDFs or resource files
              </p>

              <div className="mt-4">
                <Input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  disabled={isLoading}
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.zip"
                  onChange={(e) =>
                    handleFileUpload(e.target.files?.[0])
                  }
                />

                <Button
                  variant="outline"
                  className="cursor-pointer border-2 border-dashed"
                  asChild
                  disabled={isLoading}
                >
                  <Label htmlFor="file-upload">
                    {isLoading
                      ? 'Uploading...'
                      : 'Choose File'}
                  </Label>
                </Button>
              </div>

              {error && (
                <p className="mt-3 text-sm text-destructive">
                  {error}
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default EditChapterSecLeftFile