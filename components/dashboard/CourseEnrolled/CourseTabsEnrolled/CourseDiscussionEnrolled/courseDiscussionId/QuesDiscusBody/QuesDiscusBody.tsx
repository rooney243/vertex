'use client'

import React, { useState } from 'react'

import QuesDescusBodyQues from './QuesDiscusBodyQues'
import QuestionDiscussionBodyReply from '../QuesDiscusReply/QuesDiscusBodyReply'
import GeminiInput from './GeminiInput'

interface QuestionDiscussionBodyPropsType{
discussion:{
    id: string;
    user: {
        name: string;
        image: string | null;
    };
    timeAgo: string;
    content: string;
  title:string
  _count:{DiscussAnss:number}
  DiscussAnss:{

      id:string
    user:{
      image:string | null
      name:string
    }
    timeAgo:string
    comment:string
    replies:{
    id:string
    user:{
      image:string | null
      name:string
    }
    timeAgo:string
    comment:string
  }[]
  }[]

}
}
const QuestionDiscussionBody = ({ discussion }:QuestionDiscussionBodyPropsType) => {
  const [value, setValue] = useState(false)

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-8">

        {/* 1. Question Section */}
        <div className="border-b border-border pb-8">
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-semibold text-foreground">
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
              <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <GeminiInput />
              </div>
            )}
          </div>
        </div>

        {/* 2. Answers Section */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-medium text-foreground">
              {discussion?._count?.DiscussAnss} Answers
            </h2>
          </div>

          <div className="flex flex-col gap-10">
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