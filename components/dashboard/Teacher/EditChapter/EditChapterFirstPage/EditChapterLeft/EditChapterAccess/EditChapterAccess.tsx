import React from 'react'
import SectionAccess from './ChapterAccess'


interface EditChapterAccessPropsType{
   initialData: {
    accessAble: boolean
    order?: number
  }
}
const EditChapterAccess = ({initialData}:EditChapterAccessPropsType) => {
  return (
<>
        <SectionAccess initialData={initialData}  />
</>

  )
}

export default EditChapterAccess