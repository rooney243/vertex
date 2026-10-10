'use client'

import QuestionDiscussion from './QuestionDiscussion'


interface CardDiscussionPropsType{
  Discussion:{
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
const CardDiscussion = ({ Discussion }:CardDiscussionPropsType) => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="bg-card rounded-md border border-border shadow-sm">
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