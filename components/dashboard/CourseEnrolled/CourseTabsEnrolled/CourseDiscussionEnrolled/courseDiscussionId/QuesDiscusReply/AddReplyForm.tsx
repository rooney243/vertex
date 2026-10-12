'use client'

import React, { useState } from 'react'
import TextareaAutosize from 'react-textarea-autosize'
import { SendHorizontal, X } from 'lucide-react'
import { addDiscusQuesAns } from '@/actions/discussion/add-discussion-answer'
import { useParams } from 'next/navigation'

interface AddReplyForm {
  setAppear: React.Dispatch<React.SetStateAction<boolean>>
  parentId: string
}

const AddReplyForm = ({ setAppear, parentId }: AddReplyForm) => {
  const { id } = useParams<{ id: string }>()
  const [replyText, setReplyText] = useState('')

  const submitReply = async () => {
    const replytext = {
      idDiscuss: id,
      comment: replyText,
      parentId,
    }

    await addDiscusQuesAns(replytext)
    // const reply=await addPe
  }

  return (
    <div className="mt-3 ml-4 flex min-w-0 animate-in items-start gap-2 duration-200 fade-in zoom-in-95 sm:ml-8 md:ml-11">
      {/* صورتك الصغيرة بجانب الرد الجديد */}
      {/* <div className="mt-1 h-7 w-7 shrink-0 overflow-hidden rounded-full bg-muted">
        <Image src="/avatar/" width={28} height={28} alt="me" />
      </div> */}

      <div className="relative flex min-w-0 flex-1 items-center">
        <TextareaAutosize
          autoFocus
          minRows={1}
          placeholder="Write a reply..."
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          className="w-full resize-none rounded-2xl border border-input bg-secondary/50 px-3 py-2 pr-20 text-sm outline-none ring-0 transition-all placeholder:text-muted-foreground hover:bg-secondary/80 focus:bg-secondary/80 sm:rounded-4xl sm:px-4"
        />

        {/* أزرار الأكشن داخل الـ Input */}
        <div className="absolute right-2 flex items-center gap-1">
          <button
            onClick={() => setAppear(false)}
            className="p-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X size={16} />
          </button>

          <button
            onClick={() => {
              submitReply()
            }}
            disabled={!replyText.trim()}
            className="rounded-full bg-primary p-1.5 text-primary-foreground transition-all active:scale-90 disabled:bg-muted disabled:text-muted-foreground"
          >
            <SendHorizontal size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddReplyForm