'use client'

import { useState } from 'react'
import { ChevronUp, MessageSquare } from 'lucide-react'
import ReplyQuestionDiscussion from './ReplyQuestionDiscussion'
import QuesDescBodyReplyOnReply from './QuesDiscusBodyReplyOnReply'

interface QuestionDiscussionBodyReplyPropsType {
  data: {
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
  }
}

const QuestionDiscussionBodyReply = ({
  data,
}: QuestionDiscussionBodyReplyPropsType) => {
  const [show, setShow] = useState(false)

  return (
    <div className="mb-4 flex w-full min-w-0 flex-col border-b border-border pb-5 last:border-0 sm:pb-6">

      {/* 1. Main Answer Card */}
      {/* This contains the vote buttons and the main text of the instructor/student answer */}
      <ReplyQuestionDiscussion data={data} />

      {/* 2. Sub-Replies / Comments Section */}
      {data?.replies?.length > 0 && (
        <div className="ml-4 mt-2 min-w-0 sm:ml-8 md:ml-12">
          {!show ? (
            <button
              onClick={() => setShow(true)}
              className="group flex w-full min-w-0 items-center gap-2 text-left text-xs font-semibold text-primary transition-all hover:text-primary/80"
            >
              <MessageSquare
                size={13}
                className="shrink-0 text-primary/70 group-hover:text-primary"
              />
              <span className="shrink-0">
                Show {data?.replies?.length} replies
              </span>
              <div className="ml-1 h-px min-w-0 flex-1 bg-border sm:ml-2" />
            </button>
          ) : (
            <div className="flex min-w-0 flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-300">

              {/* Header for expanded replies */}
              <div className="mb-1 flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold tracking-wider text-muted-foreground">
                  replies
                </span>

                <button
                  onClick={() => setShow(false)}
                  className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-muted-foreground transition-all hover:text-destructive"
                >
                  <ChevronUp size={12} />
                  Hide
                </button>
              </div>

              {/* The actual list of sub-replies */}
              <div className="ml-1 flex min-w-0 flex-col gap-4 border-l-2 border-border pl-3 sm:pl-4">
                {data?.replies?.map((i, index) => {
                  return (
                    <QuesDescBodyReplyOnReply
                      key={index}
                      data={i}
                      setShow={setShow}
                    />
                  )
                })}
                {/* <QuesDescBodyReplyOnReply setShow={setShow} /> */}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default QuestionDiscussionBodyReply