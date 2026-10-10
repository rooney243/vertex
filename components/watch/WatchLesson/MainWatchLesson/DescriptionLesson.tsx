import React from 'react'

const DescriptionLesson = ({ description}:{description:string}) => {
  return (
    <div className="w-full mt-2 px-4 bg-card border border-border rounded-xl p-6 shadow-sm">
    
        <p className="text-muted-foreground leading-relaxed text-sm">
          {description}
        </p>
    </div>
  )
}

export default DescriptionLesson