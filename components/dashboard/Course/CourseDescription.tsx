import React from 'react'

const CourseDescription = ({ description }:{description:string}) => {
  return (
    <div className="flex flex-col gap-5 px-10 py-10 max-w-5xl">

      {/* العنوان */}
      <h2 className="text-2xl font-semibold text-foreground">
        Course Description
      </h2>

      {/* الوصف */}
      <pre className="whitespace-pre-wrap w-2/3 leading-relaxed text-base font-normal text-muted-foreground">
        {description}
      </pre>

    </div>
  )
}

export default CourseDescription