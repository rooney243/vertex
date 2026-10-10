import React from 'react'
import EditChapterSecLeft from './EditChapterSecLeft/EditChapterSecLeft'
import EditChapterSecRight from './EditChapterSecRight/EditChapterSecRight'

interface Option {
  id: number | string
  answerText: string
  isCorrect: boolean
}

interface QuestionData {
  id?: string
  questionText: string
  answers: Option[]
}


interface EditChapterSecondPage{
  lesson:{
questions:QuestionData[]
    image:string
attachment:string | null
}
}
const EditChapterSecondPage = ({lesson}:EditChapterSecondPage) => {
  
  return (

<div className='flex flex-col lg:flex-row px-8 gap-10 items-start'>
    
    <div className='flex-1 w-full'>
        <EditChapterSecLeft lesson={lesson} />
    </div>

    <div className='flex-1 w-full lg:border-l lg:pl-10'>
        <EditChapterSecRight lesson={lesson}/>
    </div>
  </div> 

)
}

export default EditChapterSecondPage