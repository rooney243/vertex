'use client'

import UserImage from '@/components/UserImage'
import { MessageCircle } from 'lucide-react'

interface QuesDescusBodyQuesPropsType{
  setValue: React.Dispatch<React.SetStateAction<boolean>>
  value:boolean
  discussion:{
        title:string
    id:string
    user:{
      name:string
      image:string|null
    }
    timeAgo:string
    content:string
    _count:{
      DiscussAnss:number
    }
  }
}
const QuesDescusBodyQues = ({ setValue, value, discussion }:QuesDescusBodyQuesPropsType) => {
  return (
    <>
      {/* Question Card */}
      <div className="bg-background rounded-xl p-6 shadow-sm space-y-4">

        {/* Author Info */}
        <div className="flex items-center gap-3">
          <UserImage isOnline user={discussion?.user} />

          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">
              {discussion?.user?.name}
            </span>

            <span className="text-xs text-muted-foreground">
              {discussion?.timeAgo}
            </span>
          </div>
        </div>

        {/* Question Title */}
        <h2 className="text-lg font-semibold text-foreground">
          {discussion?.title}
        </h2>

        {/* Question Body */}
        <p className="text-sm text-foreground">
          {discussion?.content}
        </p>

        {/* Question Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border mt-2">
          <div
            onClick={() => {
              setValue(!value)
            }}
            className="flex items-center gap-1.5"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{discussion?._count?.DiscussAnss} reply</span>
          </div>
        </div>

      </div>
    </>
  )
}

export default QuesDescusBodyQues