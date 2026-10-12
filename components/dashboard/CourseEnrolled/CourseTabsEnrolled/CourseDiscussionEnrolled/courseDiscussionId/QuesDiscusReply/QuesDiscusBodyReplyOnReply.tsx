'use client'

import React, { useState } from 'react'
import ReplyQuestionDiscussion from './ReplyQuestionDiscussion'

interface QuesDescBodyReplyOnReplyPropsType {
  setShow: React.Dispatch<React.SetStateAction<boolean>>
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

const QuesDescBodyReplyOnReply = ({
  setShow,
  data,
}: QuesDescBodyReplyOnReplyPropsType) => {
  const [IsCollapsed, setCollapsed] = useState(false)

  return (
    <div
      className={`col-span-21 min-w-0 w-full ${
        IsCollapsed ? 'hidden' : 'flex'
      } flex-col gap-3`}
    >
      <ReplyQuestionDiscussion data={data} />
    </div>
  )
}

export default QuesDescBodyReplyOnReply