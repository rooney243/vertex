'use client'

import React, { useState } from 'react'

import QuesDescusBodyQues from './QuesDiscusBodyQues'
import QuestionDiscussionBodyReply from '../QuesDiscusReply/QuesDiscusBodyReply'
import GeminiInput from './GeminiInput'

interface QuestionDiscussionBodyPropsType {
  discussion: {
    id: string
    user: {
      name: string
      image: string | null
    }
    timeAgo: string
    content: string
    title: string
    _count: { DiscussAnss: number }
    DiscussAnss: {
      id: string
      user: {
        image: string | null
        name: string
      }
      timeAgo: string
      comment: string
      replies: {
        id: string
        user: {
          image: string | null
          name: string
        }
        timeAgo: string
        comment: string
      }[]
    }[]
  }
}

const QuestionDiscussionBody = ({
  discussion,
}: QuestionDiscussionBodyPropsType) => {
  const [value, setValue] = useState(false)

  return (
    <div className="min-h-screen w-full min-w-0 bg-background py-6 sm:py-8 lg:py-10">
      <div className="mx-auto flex w-full max-w-4xl min-w-0 flex-col gap-6 px-3 sm:gap-8 sm:px-6">

        {/* 1. Question Section */}
        <div className="min-w-0 border-b border-border pb-6 sm:pb-8">
          <div className="flex min-w-0 flex-col gap-4">
            <h1 className="wrap-break-word text-xl font-semibold text-foreground sm:text-2xl">
              {discussion?.title}
            </h1>

            {/* The Component you created for the Question Body */}
            <QuesDescusBodyQues
              discussion={discussion}
              setValue={setValue}
              value={value}
            />

            {/* Gemini AI Integration */}
            {value && (
              <div className="mt-2 min-w-0 rounded-lg border border-primary/20 bg-primary/10 p-3 sm:mt-4 sm:p-4">
                <GeminiInput />
              </div>
            )}
          </div>
        </div>

        {/* 2. Answers Section */}
        <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <h2 className="wrap-break-word text-lg font-medium text-foreground sm:text-xl">
              {discussion?._count?.DiscussAnss} Answers
            </h2>
          </div>

          <div className="flex min-w-0 flex-col gap-6 sm:gap-10">
            {discussion?.DiscussAnss.map((i, index) => {
              return (
                <QuestionDiscussionBodyReply
                  key={index}
                  data={i}
                  // isAccepted={true}
                />
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}

export default QuestionDiscussionBody