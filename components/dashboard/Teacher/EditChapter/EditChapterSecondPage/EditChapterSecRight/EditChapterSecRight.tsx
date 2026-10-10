'use client'

import { useState } from 'react'
import {
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { FieldError } from '@/components/ui/field'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  RadioGroupItem,
  RadioGroup,
} from '@/components/ui/radio-group'

import { createExam } from '@/actions/teacher/exam/add-exam'
import { updateExam } from '@/actions/teacher/exam/edit-exam'

import { useParams } from 'next/navigation'
import { quizQuestionSchema } from '../../chapterValidationSchema'
import { toast } from 'sonner'

interface Option {
  id: number | string
  answerText: string
  isCorrect: boolean
}

interface QuestionData {
  id?: string
  questionText: string
  answers: Option[]
}
interface EditChapterRightQuizzesPropsType{
lesson:{
questions:QuestionData[]
}
}
const EditChapterRightQuizzes = ({ lesson }:EditChapterRightQuizzesPropsType) => {
  const { idLesson } = useParams <{idLesson:string}>()
  const lessonId = Array.isArray(idLesson)
    ? idLesson[0]
    : idLesson

  const formattedQuestions: QuestionData[] =
    lesson?.questions?.map((q) => ({
      id: q.id,
      questionText: q.questionText,
      answers: q.answers.map((a) => ({
        id: a.id,
        answerText: a.answerText,
        isCorrect: a.isCorrect,
      })),
    })) || []

  const [step, setStep] = useState(1)
  const [question, setQuestion] =
    useState<QuestionData[]>(formattedQuestions)

  const [isEditMode] = useState(
    formattedQuestions.length > 0
  )

  const first = formattedQuestions[0]

  const [text, setText] = useState(first?.questionText || '')

  const [options, setOptions] = useState<Option[]>(
    first?.answers || [
      { id: 1, text: '', isCorrect: false },
      { id: 2, text: '', isCorrect: false },
    ]
  )

  const correct = first?.answers?.find(
    (o) => o.isCorrect
  )

  const [selectedOptionId, setSelectedOptionId] =
    useState<string>(
      correct ? String(correct.id) : ''
    )

  const [error, setError] = useState('')

  const handleNavigation = (targetStep: number) => {
    const validation = quizQuestionSchema.safeParse({
      text,
      options: options.map((opt) => ({
        ...opt,
        isCorrect:
          String(opt.id) === selectedOptionId,
      })),
    })

    if (!validation.success) {
      setError(validation.error.issues[0].message)
      return
    }

    setError('')

    const current: QuestionData = {
      id: question[step - 1]?.id,
      questionText:text,
      answers: options.map((opt) => ({
        ...opt,
        isCorrect:
          String(opt.id) === selectedOptionId,
      })),
    }

    const updated = [...question]
    updated[step - 1] = current

    setQuestion(updated)
    setStep(targetStep)

    const next = updated[targetStep - 1]

    if (next) {
      setText(next.questionText)
      setOptions(next.answers)

      const correctOpt = next.answers.find(
        (o) => o.isCorrect
      )

      setSelectedOptionId(
        correctOpt ? String(correctOpt.id) : ''
      )
    } else {
      setText('')
      setOptions([
        {
          id: Date.now(),
          answerText: '',
          isCorrect: false,
        },
        {
          id: Date.now() + 1,
          answerText: '',
          isCorrect: false,
        },
      ])
      setSelectedOptionId('')
    }
  }

  const submitQuestionHandler = async () => {
    const validation = quizQuestionSchema.safeParse({
      text,
      options: options.map((opt) => ({
        ...opt,
        isCorrect:
          String(opt.id) === selectedOptionId,
      })),
    })

    if (!validation.success) {
      setError(validation.error.issues[0].message)
      return
    }

    const last: QuestionData = {
      id: question[step - 1]?.id,
      questionText:text,
      answers: options.map((opt) => ({
        ...opt,
        isCorrect:
          String(opt.id) === selectedOptionId,
      })),
    }

    const final = [...question]
    final[step - 1] = last

    try {
      if (isEditMode) {
        await updateExam({
          id: lessonId,
          examData: final,
        })
      } else {
        await createExam({
          id: lessonId,
          examData: final,
        })
      }

      toast.success('Success!', {
        position: 'bottom-right',
      })
    } catch (err) {
      console.error(err)

      toast.error('Error saving quiz', {
        position: 'bottom-right',
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          Question {step} / 4
        </span>
      </div>

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">
            Lesson Quiz
          </CardTitle>

          <CardDescription>
            Fill in the question and options below.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          {error && <FieldError>{error}</FieldError>}

          <RadioGroup
            value={selectedOptionId}
            onValueChange={setSelectedOptionId}
          >
            {options.map((opt, i) => (
              <div
                key={opt.id}
                className="flex items-center gap-2"
              >
                <RadioGroupItem
                  value={String(opt.id)}
                />

                <Input
                  value={opt.answerText}
                  onChange={(e) => {
                    const copy = [...options]
                    copy[i].answerText = e.target.value
                    setOptions(copy)
                  }}
                />
              </div>
            ))}
          </RadioGroup>
        </CardContent>

        <CardFooter className="flex justify-between">
          <Button
            disabled={step === 1}
            onClick={() => handleNavigation(step - 1)}
          >
            <ChevronLeft size={14} />
            Back
          </Button>

          {step < 4 ? (
            <Button
              onClick={() =>
                handleNavigation(step + 1)
              }
            >
              Next
              <ChevronRight size={14} />
            </Button>
          ) : (
            <Button onClick={submitQuestionHandler}>
              Save Quiz
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}

export default EditChapterRightQuizzes