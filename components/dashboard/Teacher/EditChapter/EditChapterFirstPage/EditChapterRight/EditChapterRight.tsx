import React from 'react'
import EditChapterVideo from './EditChapterVideo'
import EditChapterAccess from '../EditChapterLeft/EditChapterAccess/EditChapterAccess'

interface lessonType{
  id:string,
  videoURL:string,
  accessAble:boolean,
  order?: number
  
}
const EditChapterRight = ({lesson}:{lesson:lessonType}) => {
  return (
    <div className='basis-1/2 flex flex-col gap-5'>

      <EditChapterVideo initialData={lesson}/>
      <EditChapterAccess initialData={{accessAble:lesson?.accessAble,order:lesson?.order}} />

    </div>
  )
}

export default EditChapterRight