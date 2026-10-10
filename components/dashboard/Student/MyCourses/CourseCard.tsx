'use client'
import React from 'react'
import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useRouter } from 'next/navigation'

interface CourseCardProps {
  key:number
  image: string
  courseId:string
  title: string
  instructor: string
  progress: number
  status: 'in-progress' | 'completed'
}

const CourseCard = ({
  key,
  courseId,
  image,
  title,
  instructor,
  progress,
  status,
}: CourseCardProps) => {

const router=useRouter()
const handleChange=()=>{
router.push(`/course/${courseId}`)
}

  return (
    <Card className="overflow-hidden" key={key}>
      <div className="relative aspect-video w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      <CardContent className="space-y-4 p-5">
        <div>
          <h3 className="line-clamp-1 font-semibold">
            {title}
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            By {instructor}
          </p>
        </div>

        {status === 'completed' ? (
          <div className="flex items-center gap-2 text-sm font-medium">
            <CheckCircle2 className="size-4" />
            Completed
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Progress
              </span>

              <span className="font-medium">
                {progress}%
              </span>
            </div>

            <Progress value={progress} />
          </div>
        )}

        <Button className="w-full" onClick={handleChange} >
          {status === 'completed' ? 'View Course' : 'Continue'}
          <ArrowRight />
        </Button>
      </CardContent>
    </Card>
  )
}

export default CourseCard