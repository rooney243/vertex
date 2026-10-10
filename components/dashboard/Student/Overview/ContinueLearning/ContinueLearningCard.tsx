import React from 'react'
import Image from 'next/image'
import { ArrowRight, Dot } from 'lucide-react'

import {
  Card,
  CardContent,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ContinueLearningCardProps {
  image: string | null
  courseTitle: string
  sectionTitle: string
  lessonTitle: string
  progress: number
}

const ContinueLearningCard = ({
  image,
  courseTitle,
  sectionTitle,
  lessonTitle,
  progress,
}: ContinueLearningCardProps) => {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        <div className="relative h-48 w-full md:h-auto md:w-64">
          {image && (
            <Image
              src={'http://localhost:3000/uploads/imageLesson/1791060028047-ee7027b2.png' }
              alt={courseTitle}
              fill
              className="object-cover"
            />
          )}
        </div>

        <CardContent className="flex flex-1 flex-col justify-between gap-5 p-5">
          <div>
            <p className="text-sm text-muted-foreground">
              Continue Learning
            </p>

            <h3 className="mt-1 text-xl font-semibold">
              {lessonTitle}
            </h3>

            <p className="mt-2 flex gap-1 text-sm text-muted-foreground">
              {courseTitle}  <Dot/>  {sectionTitle}
            </p>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Progress
              </span>

              <span className="font-medium">
                {progress?.toFixed(2)}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button>
              Continue
              <ArrowRight />
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}

export default ContinueLearningCard