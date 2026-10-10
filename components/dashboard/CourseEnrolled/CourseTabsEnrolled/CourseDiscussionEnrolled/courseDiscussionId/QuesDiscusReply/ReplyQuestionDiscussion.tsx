'use client'
import React, { useState } from 'react'

import AddReplyForm from './AddReplyForm';
import UserImage from '@/components/UserImage';

interface ReplyQuestionDiscussionPropsType{
  data:{
    id:string
    user:{
      image:string | null
      name:string
    }
    timeAgo:string
    comment:string
  }
}
const ReplyQuestionDiscussion = ({data}:ReplyQuestionDiscussionPropsType) => {
 
  const [appear, setAppear] = useState(false)




  return (
    <div className="group relative rounded-xl p-3 transition-all hover:bg-secondary/5">
      
      <div className="flex gap-3">
        <div className="relative h-8 w-8 shrink-0">
                 <UserImage isOnline user={data?.user} />
        </div> 

        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-foreground">
              {data?.user?.name}
            </h4>

            <span className="text-[10px] text-muted-foreground">
              {data?.timeAgo}
            </span>
          </div>

          <p className="mt-1 text-sm text-muted-foreground/90">
            {data?.comment}
          </p>

          <div className="mt-2 flex items-center gap-4">
            <button 
              onClick={() => setAppear(!appear)}
              className="text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              Reply
            </button>

            <button className="text-xs font-semibold text-muted-foreground hover:text-destructive transition-colors">
              Like
            </button>
          </div>
        </div>
      </div>

      {/* حقل الرد بنمط فيسبوك (Facebook Style Input) */}
      {appear && (
        <AddReplyForm
          parentId={data?.id}
          setAppear={setAppear}
        />
      )}
    </div>
  )
}

export default ReplyQuestionDiscussion