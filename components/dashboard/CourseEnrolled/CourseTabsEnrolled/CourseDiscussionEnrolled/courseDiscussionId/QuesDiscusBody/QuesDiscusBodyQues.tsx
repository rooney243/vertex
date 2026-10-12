'use client'

import UserImage from '@/components/UserImage'
import { MessageCircle } from 'lucide-react'

interface QuesDescusBodyQuesPropsType {
  setValue: React.Dispatch<React.SetStateAction<boolean>>
  value: boolean
  discussion: {
    title: string
    id: string
    user: {
      name: string
      image: string | null
    }
    timeAgo: string
    content: string
    _count: {
      DiscussAnss: number
    }
  }
}

const QuesDescusBodyQues = ({
  setValue,
  value,
  discussion,
}: QuesDescusBodyQuesPropsType) => {
  return (
    <>
      {/* Question Card */}
      <div className="w-full min-w-0 space-y-4 rounded-xl bg-background p-4 shadow-sm sm:p-6">

        {/* Author Info */}
        <div className="flex min-w-0 items-center gap-3">
          <UserImage isOnline user={discussion?.user} />

          <div className="flex min-w-0 flex-col">
            <span className="wrap-break-word text-sm font-medium text-foreground">
              {discussion?.user?.name}
            </span>

            <span className="text-xs text-muted-foreground">
              {discussion?.timeAgo}
            </span>
          </div>
        </div>

        {/* Question Title */}
        <h2 className="wrap-break-word text-base font-semibold text-foreground sm:text-lg">
          {discussion?.title}
        </h2>

        {/* Question Body */}
        <p className="whitespace-pre-wrap wrap-break-word text-sm leading-6 text-foreground sm:text-base">
          {discussion?.content}
        </p>

        {/* Question Footer */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-xs text-muted-foreground sm:pt-2">
          <div
            onClick={() => {
              setValue(!value)
            }}
            className="flex cursor-pointer items-center gap-1.5"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{discussion?._count?.DiscussAnss} reply</span>
          </div>
        </div>

      </div>
    </>
  )
}

export default QuesDescusBodyQues