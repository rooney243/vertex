import React from 'react'

const CourseDescription = ({ description }: { description: string }) => {
  return (
    <div className="flex max-w-5xl flex-col gap-5 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">

      {/* العنوان */}
      <h2 className="text-2xl font-semibold text-foreground">
        Course Description
      </h2>

      {/* الوصف */}
      <pre className="w-full whitespace-pre-wrap wrap-break-word text-base font-normal leading-relaxed text-muted-foreground lg:w-2/3">
        {description}
      </pre>

    </div>
  )
}

export default CourseDescription