'use client'

import React, { useState } from 'react'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import EditChapterFirstPage from './EditChapterFirstPage/EditChapterFirstPage'
import EditChapterSecondPage from './EditChapterSecondPage/EditChapterSecondPage'
import { Button } from '@/components/ui/button'
import { updateLesson } from '@/actions/teacher/lesson/edit-lesson'
import { getLesson } from '@/actions/teacher/lesson/get-lesson'
import { publishSchema } from './chapterValidationSchema'
import { LessonStatus } from "@prisma/client"
import { toast } from 'sonner'
interface lessonType {
  id: string
  description: string | null
  sectionId: string
  title: string
  status:  LessonStatus
    videoURL: string;
      image:string
attachment:string | null

    accessAble: boolean;
questions: {
  id: string
  lessonId: string
  questionText: string
  answers: {
    id: string
    questionId: string
    answerText: string
    isCorrect: boolean
  }[]
}[]}

const EditChapterPage = ({ lesson }:{lesson:lessonType}) => {
  const [step, setStep] = useState(1)

  const submitHandler = async () => {
    const dbData = await getLesson(lesson.id)

    const finalQuestions = lesson.questions

    const payload = {
      title: dbData?.title,
      description: dbData?.description,
      videoURL: dbData?.videoURL,
      attachment: dbData?.attachment,
      questions: finalQuestions,
    }

    const result = publishSchema.safeParse(payload)

    if (!result.success) {
      toast('complete all the fields', { position: 'bottom-right' })
      return
    }

    const status = lesson?.status

     await updateLesson({
      id: lesson.id,
      status,
      type: 'lesson',
    })
  }

  return (
    <>
      <div className="flex items-center justify-end px-8 py-6">
        <div className="flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 shadow-sm">
          <span className="text-xs font-bold uppercase text-muted-foreground">
            Step
          </span>
          <span className="text-sm font-bold text-primary">
            {`${step}`} / 2
          </span>
        </div>
      </div>

      {step === 1 ? (
        <EditChapterFirstPage lesson={lesson} />
      ) : (
        <EditChapterSecondPage lesson={lesson} />
      )}

      <div className="mt-12 flex items-center justify-between px-8 pb-10">
        <div>
          {step > 1 && (
            <Button variant="ghost" onClick={() => setStep(1)}>
              <ArrowLeft size={18} />
              Previous Step
            </Button>
          )}
        </div>

        <div>
          <Button
            variant="ghost"
            onClick={() =>
              step === 1 ? setStep(2) : submitHandler()
            }
            className="text-primary hover:text-primary/80"
          >
            {step === 1 ? (
              <>
                Next Step
                <ArrowRight size={18} />
              </>
            ) : (
              lesson.status === 'DRAFT' && 'REAQUEST TO PUBLISH' ||
              lesson.status === 'EDITING'
                ? 'REAQUEST TO PUBLISH'
                : ` MAKE IT EDITING `
            )}
          </Button>

          <div className="text-muted-foreground">
            {lesson?.status}
          </div>
        </div>
      </div>
    </>
  )
}

export default EditChapterPage