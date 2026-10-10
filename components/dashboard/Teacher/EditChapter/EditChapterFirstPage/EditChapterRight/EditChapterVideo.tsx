'use client'

import { useState } from 'react'
import {
  Pencil,
  PlusCircle,
  Video,
  X,
  Upload,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { updateLesson } from '@/actions/teacher/lesson/edit-lesson'
import { getVideoDuration } from '@/lib/gitVideoDuration'
import { useRouter } from 'next/navigation'

const EditChapterVideo = ({
  initialData,
}: {
  initialData: {
    id: string
    videoURL: string
  }
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [videoURL, setVideoURL] = useState(initialData.videoURL || '')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  const handleUpload = async (file: File | undefined) => {
    if (!file) {
      setError('Please select a video file')
      return
    }

    try {
      setError('')
      setIsLoading(true)

      const durationInSeconds = await getVideoDuration(file)

      await updateLesson({
        id: initialData.id,
        duration: durationInSeconds,
        videoURL: file,
      })

      setVideoURL(URL.createObjectURL(file))
      router.refresh()

      setIsEditing(false)
    } catch (error) {
      console.error('Error while uploading video:', error)

      setError('Failed to upload video. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle className="text-lg text-card-foreground">
            Chapter Video
          </CardTitle>

          <CardDescription className="mt-1">
            Upload the main lesson video for this chapter.
          </CardDescription>
        </div>

        <Button
          onClick={() => {
            setError('')
            setIsEditing(!isEditing)
          }}
          variant="ghost"
          size="sm"
          className="flex items-center gap-2"
        >
          {isEditing ? (
            <>
              <X className="h-4 w-4" />
              Cancel
            </>
          ) : !videoURL ? (
            <>
              <PlusCircle className="h-4 w-4" />
              Add Video
            </>
          ) : (
            <>
              <Pencil className="h-4 w-4" />
              Edit Video
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent>
        {!isEditing &&
          (!videoURL ? (
            <div className="flex h-60 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted">
              <Video className="mb-3 h-10 w-10 text-muted-foreground" />

              <p className="text-sm text-muted-foreground">
                No video uploaded yet
              </p>
            </div>
          ) : (
            <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-black">
              <video
                src={videoURL}
                controls
                className="h-full w-full"
              />
            </div>
          ))}

        {isEditing && (
          <div className="flex h-60 flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted">
            <div className="px-6 text-center">
              <Video className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />

              <h5 className="font-medium text-foreground">
                Upload Chapter Video
              </h5>

              <p className="mt-1 text-sm text-muted-foreground">
                Supported formats: MP4, MOV, WEBM
              </p>

              <div className="mt-5">
                <input
                  type="file"
                  id="video"
                  className="hidden"
                  accept="video/*"
                  disabled={isLoading}
                  onChange={(e) =>
                    handleUpload(e.target.files?.[0])
                  }
                />

                <Button
                  variant="outline"
                  asChild
                  disabled={isLoading}
                  className="cursor-pointer"
                >
                  <label
                    htmlFor="video"
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <Upload className="h-4 w-4" />

                    {isLoading
                      ? 'Uploading...'
                      : 'Choose Video File'}
                  </label>
                </Button>
              </div>

              {error && (
                <p className="mt-3 text-sm text-destructive">
                  {error}
                </p>
              )}

              <p className="mt-5 text-xs italic text-muted-foreground">
                Videos remain private until this chapter is published.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default EditChapterVideo