'use client'

import QuestionDiscussion from './QuestionDiscussion'

interface CardDiscussionPropsType {
  Discussion: {
    id: string;
    title: string;
    content: string;
    user: {
      name: string;
      image: string | null;
    };
    timeAgo: string;
    _count: {
      DiscussAnss: number;
    };
  }[]
}

const CardDiscussion = ({ Discussion }: CardDiscussionPropsType) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-3 py-5 sm:px-6 sm:py-8">
      <div className="w-full min-w-0 bg-card rounded-md border border-border shadow-sm">
        <div className="flex flex-col">
          {Discussion.map((i, index) => {
            return (
              <QuestionDiscussion
                key={index}
                data={i}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CardDiscussion