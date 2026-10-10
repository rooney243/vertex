'use client'

import React, { useRef } from 'react'
import TextareaAutosize from 'react-textarea-autosize'
import { cn } from '@/lib/utils'
import { ArrowUp } from 'lucide-react'
import { addDiscusQuesAns } from '@/actions/discussion/add-discussion-answer'
import { useParams } from 'next/navigation'

export default function GeminiInput() {
  const { id } = useParams<{id:string}>()

  const textInput = useRef<HTMLTextAreaElement>(null)

  const handleSend = async () => {
    const value = textInput.current?.value

    if (value?.trim()) {
      const replyData = {
        idDiscuss: id,
        comment: value,
      }

      await addDiscusQuesAns(replyData)
    }
  }

  return (
    <div className="group relative flex items-end w-full max-w-3xl gap-2 p-1.5 bg-secondary/50 rounded-[26px] border border-input transition-all focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20">

      <TextareaAutosize
        ref={textInput}
        maxRows={10}
        minRows={1}
        placeholder="Add Comment..."
        className={cn(
          "flex-1 min-h-11 w-full resize-none bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground disabled:opacity-50"
        )}
      />

      <button
        onClick={handleSend}
        className="mb-1 mr-1 p-2.5 bg-primary text-primary-foreground rounded-full hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-sm"
      >
        <ArrowUp className="w-4 h-4 stroke-[3px]" />
      </button>

    </div>
  )
}