import React from 'react'
import CostumsizeChapter from './CostumsizeChapter/CostumsizeChapter'
// import EditChapterAccess from './EditChapterAccess/EditChapterAccess'

interface EditChapterLeftPropsType{
    lesson:{
    id:string
    title:string
    description:string | null
  }
}
const EditChapterLeft = ({lesson}:EditChapterLeftPropsType) => {
  
  return (
            <CostumsizeChapter lesson={lesson} />
  )
}

export default EditChapterLeft