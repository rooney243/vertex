import React from 'react'
import EditChapterLeft from './EditChapterLeft/EditChapterLeft'
import EditChapterRight from './EditChapterRight/EditChapterRight'

interface EditChapterFirstPagePropsType{
   lesson:{
    id:string
    title:string
    description:string | null
    videoURL:string,
    accessAble:boolean,

  }
}
const EditChapterFirstPage = ({ lesson }:EditChapterFirstPagePropsType) => {
  return (
    <div className="flex flex-col items-start gap-10 px-8 lg:flex-row">
      <div className="w-full flex-1">
        <EditChapterLeft lesson={lesson} />
      </div>

      <div className="w-full flex-1 lg:border-l lg:border-border lg:pl-10">
        <EditChapterRight lesson={lesson} />
      </div>
    </div>
  )
}

export default EditChapterFirstPage