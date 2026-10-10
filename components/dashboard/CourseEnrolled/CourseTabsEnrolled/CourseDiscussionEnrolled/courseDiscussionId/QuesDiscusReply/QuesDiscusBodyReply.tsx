'use client'
import { useState } from 'react'
import {  ChevronUp, MessageSquare } from 'lucide-react'
import ReplyQuestionDiscussion from './ReplyQuestionDiscussion'
import QuesDescBodyReplyOnReply from './QuesDiscusBodyReplyOnReply'

interface QuestionDiscussionBodyReplyPropsType{
  data:{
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
  }
  
}
const QuestionDiscussionBodyReply = ({data}:QuestionDiscussionBodyReplyPropsType) => {
  const [show, setShow] = useState(false)

  return (
    <div className="flex flex-col w-full border-b border-border pb-6 last:border-0 mb-4">
      
      {/* 1. Main Answer Card */}
      {/* This contains the vote buttons and the main text of the instructor/student answer */}
      <ReplyQuestionDiscussion data={data}/>

      {/* 2. Sub-Replies / Comments Section */}
      {(data?.replies?.length >0)  &&
        <div className="ml-12 mt-2"> 
        {!show ? (
          <button
            onClick={() => setShow(true)}
            className="group flex items-center gap-2 text-[12px] font-semibold text-primary hover:text-primary/80 transition-all"
          >
            <MessageSquare size={13} className="text-primary/70 group-hover:text-primary" />
            Show {data?.replies?.length} replies
            <div className="h-px flex-1 bg-border ml-2" />
          </button>
        ) : (
          <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            
            {/* Header for expanded replies */}
            <div className="flex items-center justify-between mb-1">
               <span className="text-[11px] tracking-wider font-bold text-muted-foreground">
                 replies
               </span>

               <button
                  onClick={() => setShow(false)}
                  className="flex items-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-destructive transition-all"
                >
                  <ChevronUp size={12} />
                  Hide
                </button>
            </div>

            {/* The actual list of sub-replies */}
            <div className="flex flex-col gap-4 pl-4 border-l-2 border-border ml-1">
             {data?.replies?.map((i,index)=>{
                    return (
                      <QuesDescBodyReplyOnReply key={index} data={i} setShow={setShow} />
                    )
             })}
              {/* <QuesDescBodyReplyOnReply setShow={setShow} /> */}
              
             
            </div>
          </div>
        )}
      </div>
}

    </div>
  )
}

export default QuestionDiscussionBodyReply