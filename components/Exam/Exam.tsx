"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useParams, useRouter } from 'next/navigation'; 
import { createStudentProgress } from "@/actions/studentprogress/add-student-progress"

type Answer = {
  answerText: string
  isCorrect: boolean
}

type Question = {
  id: string
  questionText: string
  answers: Answer[]
}

type ExamProps = {
  courseId:string
  questions: Question[]
  currentLesson:{
    sectionId:string
    order:number
  }
  NextItem:{
    id:string
    type:'lesson'|'project'
    sectionId:string
    title:string
    order:number
  }|null
}

const Exam = ({ exam }:{exam:ExamProps}) => {





const { lessonId } = useParams<{ lessonId: string }>()
  
  // --- 1. States ---
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({})
  const [score, setScore] = useState<number | null>(null)

  // --- 2. Derived State (Variables) ---
  const answeredCount = Object.keys(selectedAnswers).length
  const allAnswered = exam.questions.length > 0 && answeredCount === exam.questions.length
  const percentage = score !== null ? Math.round((score / exam.questions.length) * 100) : 0
  const isPassed = percentage >= 50
  const router = useRouter();

  // --- 3. Functions ---
  const handleSelect = (questionId: string, answerText: string) => {
    if (score !== null) return // منع التعديل بعد التسليم
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: answerText }))
  }

  const handleSubmit = async() => {
    
    if(allAnswered){


    const totalScore = exam.questions.reduce((count, question) => {
      const correctAnswer = question.answers.find((ans) => ans.isCorrect)
      return selectedAnswers[question.id] === correctAnswer?.answerText ? count + 1 : count
    }, 0)
    setScore(totalScore)

      if(exam.NextItem!=null )
      {

            // const updateNextLesson={
            //   id:exam.NextItem?.id,
            // isUnlocked:true
            //   // accessAble:true,// this is wrong man
            // }


      if (!lessonId ) {
        throw new Error("Lesson ID is required")
      }

      await createStudentProgress({
        idCourse:exam.courseId,
        lessonId:lessonId,
        NextlessonId:exam.NextItem.id,
          order:exam.currentLesson.order,
          type:exam?.NextItem?.type,
          isPassed:isPassed
        })



      }else{
        console.log('no next Item');
        
      }

        setTimeout(() => {
        if(exam.NextItem?.type==='lesson' && exam.NextItem!=null){
          
            router.push(`/watch/section/${exam.NextItem.sectionId}/lesson/${exam.NextItem.id}`);        
        }
          else if(exam.NextItem?.type==='project' && exam.NextItem!=null) {
                router.push(`/assignment/${exam.NextItem.id}`);    
          }
          else{
            router.replace(`/course/${exam.courseId}`);
          }
      }, 2000);

    }
    else{ 
        setScore(null)
        return null
      }
  }


  // --- Empty State ---
  if (!exam.questions.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <Card className="border-dashed p-10 text-muted-foreground">
          No exam has been added for this lesson yet.
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 flex flex-col gap-10">
      
      {/* Header Section (Info or Score) */}
      {score === null ? (
        <div className="flex items-center justify-between rounded-3xl border p-6 shadow-sm">
          <div>
            <h1 className="text-xl font-bold sm:text-3xl">Test Your Knowledge</h1>
            <p className="text-sm text-muted-foreground">
              Select one answer for each question.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border px-4 py-3 text-center">
            <p className="text-sm font-bold">
              {answeredCount} / {exam.questions.length}
            </p>
            <p className="text-[10px] uppercase">Solved</p>
          </div>
        </div>
      ) : (
        <div
          className={`flex items-center justify-between rounded-3xl border p-6 ${
            isPassed
              ? 'bg-primary/10 border-primary/20'
              : 'bg-destructive/10 border-destructive/20'
          }`}
        >
          <div>
            <p className="text-lg font-bold">
              <span
                className={
                  isPassed
                    ? 'text-primary'
                    : 'text-destructive'
                }
              >
                Your Score: {score} / {exam.questions.length}
              </span>
            </p>

            <p className="text-xs text-muted-foreground">
              Result saved successfully.
            </p>
          </div>

          <span
            className={`text-3xl font-black ${
              isPassed
                ? 'text-primary'
                : 'text-destructive'
            }`}
          >
            {percentage}%
          </span>
        </div>
      )}

      {/* Questions List */}
      <div className="flex flex-col gap-6">
        {exam.questions.map((question, index) => (
          <Card key={question.id} className="overflow-hidden shadow-sm">
            <CardHeader className="flex-row items-start gap-4 space-y-0 pb-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {index + 1}
              </span>

              <CardTitle className="text-base leading-tight sm:text-lg">
                {question.questionText}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <RadioGroup
                value={selectedAnswers[question.id]}
                onValueChange={(value) => handleSelect(question.id, value)}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                disabled={score !== null}
              >
                {question.answers.map((answer, i) => {
                  const optionId = `${question.id}-${i}`
                  const isSelected = selectedAnswers[question.id] === answer.answerText

                  return (
                    <Label
                      key={optionId}
                      htmlFor={optionId}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "hover:bg-muted/50"
                      } ${
                        score !== null
                          ? 'opacity-70 cursor-default'
                          : ''
                      }`}
                    >
                      <RadioGroupItem
                        id={optionId}
                        value={answer.answerText}
                      />

                      <span className="text-sm">
                        {answer.answerText}
                      </span>
                    </Label>
                  )
                })}
              </RadioGroup>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Footer Action Area */}
      <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          {score !== null 
            ? "You have completed the quiz." 
            : allAnswered
              ? "Ready to submit!"
              : "Please answer all questions."
          }
        </p>
        
        
        <Button
          onClick={handleSubmit}
          disabled={score!==null}
          size="lg"
          className="w-full sm:w-44"
        >
          Submit Quiz
        </Button>
        
      </div>
    </div>
  )
}

export default Exam