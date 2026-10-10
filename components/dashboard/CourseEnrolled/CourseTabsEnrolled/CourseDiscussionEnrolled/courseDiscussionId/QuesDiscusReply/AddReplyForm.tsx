'use client'

import React, { useState } from 'react'
import TextareaAutosize from "react-textarea-autosize";
import { SendHorizontal, X } from "lucide-react";
import { addDiscusQuesAns } from '@/actions/discussion/add-discussion-answer';
import { useParams } from 'next/navigation';

interface AddReplyForm{
  setAppear:React.Dispatch<React.SetStateAction<boolean>>;
  parentId:string
}
const AddReplyForm = ({setAppear,parentId}:AddReplyForm) => {


    
const {id}=useParams<{id:string}>()
      const [replyText, setReplyText] = useState("")

const submitReply=async()=>{

 const replytext={
idDiscuss:id
,comment:replyText
,parentId
}

  await addDiscusQuesAns(replytext)
// const reply=await addPe

}

  return (
<div className="mt-3 ml-11 flex gap-2 items-start animate-in fade-in zoom-in-95 duration-200">
          {/* صورتك الصغيرة بجانب الرد الجديد */}
          {/* <div className="h-7 w-7 rounded-full bg-muted shrink-0 overflow-hidden mt-1">
             <Image src="/avatar/" width={28} height={28} alt="me" />
          </div> */}

          <div className="relative flex-1 flex items-center">
            <TextareaAutosize
              autoFocus
              minRows={1}
              placeholder="Write a reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="w-full bg-secondary/50 hover:bg-secondary/80 focus:bg-secondary/80 px-4 py-2 pr-12 rounded-4xl text-sm resize-none transition-all outline-none border border-input ring-0 placeholder:text-muted-foreground"
            />
            
            {/* أزرار الأكشن داخل الـ Input */}
            <div className="absolute right-2 flex items-center gap-1">
               
                <button 
                  onClick={() => setAppear(false)}
                  className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={16} />
                </button>
              
              <button
                onClick={()=>{submitReply()}} 
                disabled={!replyText.trim()}
                className="p-1.5 bg-primary text-primary-foreground rounded-full disabled:bg-muted disabled:text-muted-foreground transition-all active:scale-90"
              >
                <SendHorizontal size={14} />
              </button>
            </div>
          </div>
        </div>
  )
}

export default AddReplyForm