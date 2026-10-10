'use client'

import { useState } from 'react'
import { Pencil, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { updateLesson } from '@/actions/teacher/lesson/edit-lesson'
import { useParams, useRouter } from 'next/navigation'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function ChapterAccess({
  initialData,
}: {
  initialData: {
    accessAble: boolean
    order?: number
  }
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [isFree, setIsFree] = useState(initialData?.accessAble)

  const router = useRouter()
  const { idLesson } = useParams<{idLesson:string}>()

  const submitAccessHandler = async () => {
    // if (initialData?.order === 1 ) {
    //   setIsFree(true)
    // }

    await updateLesson({
      id: idLesson,
      accessAble: isFree,
    })

    router.refresh()

    setIsEditing(false)
  }

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle className="text-lg text-card-foreground">
            Access Settings
          </CardTitle>

          <CardDescription className="mt-1">
            Control whether this chapter is free or locked.
          </CardDescription>
        </div>

        <Button
          onClick={() => setIsEditing(!isEditing)}
          variant="ghost"
          size="sm"
          className="flex items-center gap-2"
        >
          {isEditing ? (
            <>Cancel</>
          ) : (
            <>
              <Pencil className="h-4 w-4" />
              Edit access
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent>
        {!isEditing ? (
          <div className="flex min-h-22.5 items-center rounded-xl border border-border bg-muted p-4">
            {isFree ? (
              <span className="rounded-md border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase text-primary">
                Free for preview
              </span>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Lock className="h-4 w-4" />

                <span className="text-sm font-medium">
                  This chapter is locked
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="animate-in space-y-4 fade-in duration-200">
            <div className="flex items-start space-x-3 rounded-xl border border-border bg-muted p-4">
              <Checkbox
                id="free"
                checked={isFree}
                onCheckedChange={(checked) =>
                  setIsFree(!!checked)
                }
              />

              <div className="space-y-1 leading-none">
                <label
                  htmlFor="free"
                  className="cursor-pointer text-sm font-medium text-foreground"
                >
                  Make this chapter free for preview
                </label>

                <p className="text-xs text-muted-foreground">
                  Students can watch this chapter without purchasing the
                  course.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>

              <Button
                onClick={submitAccessHandler}
                size="sm"
              >
                Save Changes
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}