'use client'

import React, { useState } from 'react'

import AddReplyForm from './AddReplyForm'
import UserImage from '@/components/UserImage'

interface ReplyQuestionDiscussionPropsType {
  data: {
    id: string
    user: {
      image: string | null
      name: string
    }
    timeAgo: string
    comment: string
  }
}

const ReplyQuestionDiscussion = ({ data }: ReplyQuestionDiscussionPropsType) => {
  const [appear, setAppear] = useState(false)

  return (
    <div className="group relative w-full min-w-0 rounded-xl p-2 transition-all hover:bg-secondary/5 sm:p-3">

      <div className="flex min-w-0 gap-2 sm:gap-3">
        <div className="relative h-8 w-8 shrink-0">
          <UserImage isOnline user={data?.user} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <h4 className="max-w-full wrap-break-word text-sm font-bold text-foreground">
              {data?.user?.name}
            </h4>

            <span className="text-[10px] text-muted-foreground">
              {data?.timeAgo}
            </span>
          </div>

          <p className="mt-1 whitespace-pre-wrap wrap-break-word text-sm leading-6 text-muted-foreground/90">
            {data?.comment}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setAppear(!appear)}
              className="text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              Reply
            </button>

            <button className="text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive">
              Like
            </button>
          </div>
        </div>
      </div>

      {/* Facebook Style Input */}
      {appear && (
        <div className="mt-3 min-w-0">
          <AddReplyForm
            parentId={data?.id}
            setAppear={setAppear}
          />
        </div>
      )}
    </div>
  )
}

export default ReplyQuestionDiscussion