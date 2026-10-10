import React from 'react'
import EditChapterSecLeftImg from './EditChapterSecLeftImg'
import EditChapterSecLeftFile from './EditChapterSecLeftFile'
import { FileText } from 'lucide-react'

interface EditChapterSecLeftPropsType{
lesson:{
  image:string
attachment:string | null
}
}
const EditChapterSecLeft = ({ lesson }:EditChapterSecLeftPropsType) => {

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-x-2">
        <div className="rounded-full bg-primary/10 p-2 text-primary">
          <FileText size={20} />
        </div>

        <span className="text-lg font-bold text-foreground">
          Media & Attachments
        </span>
      </div>

      <EditChapterSecLeftImg initialData={lesson?.image} />
      <EditChapterSecLeftFile initialData={lesson?.attachment} />
    </div>
  )
}

export default EditChapterSecLeft