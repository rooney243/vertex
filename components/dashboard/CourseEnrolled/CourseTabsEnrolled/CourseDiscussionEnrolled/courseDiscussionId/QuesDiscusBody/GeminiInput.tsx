'use client'

import React, { useRef } from 'react'
import TextareaAutosize from 'react-textarea-autosize'
import { cn } from '@/lib/utils'
import { ArrowUp } from 'lucide-react'
import { addDiscusQuesAns } from '@/actions/discussion/add-discussion-answer'
import { useParams } from 'next/navigation'

export default function GeminiInput() {
  const { id } = useParams<{ id: string }>()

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
    <div
      className={cn(
        'flex w-full min-w-0 items-end gap-2 rounded-xl border border-input bg-background p-2',
        'transition-colors focus-within:border-primary/50'
      )}
    >
      <TextareaAutosize
        ref={textInput}
        maxRows={6}
        minRows={1}
        placeholder="Write a comment..."
        className={cn(
          'min-h-9 min-w-0 flex-1 resize-none bg-transparent px-2 py-2 text-sm',
          'leading-5 outline-none placeholder:text-muted-foreground'
        )}
      />

      <button
        type="button"
        onClick={handleSend}
        // disabled={!textInput.current?.value?.trim()}
        aria-label="Send comment"
        className={cn(
          'mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
          'bg-primary text-primary-foreground transition-colors hover:bg-primary/90',
          'active:scale-95 disabled:cursor-not-allowed disabled:opacity-50'
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  )
}