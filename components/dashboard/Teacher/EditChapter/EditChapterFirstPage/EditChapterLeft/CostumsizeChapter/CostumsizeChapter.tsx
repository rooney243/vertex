import { LayoutDashboard } from 'lucide-react'
import React from 'react'
import EditChapterTitle from './EditChapterTitle'
import EditChapterDescription from './EditChapterDescription'


interface costumsizeChapterPropsType{
  lesson:{
    id:string
    title:string
    description:string | null
  }
}
const CostumsizeChapter = ({ lesson }:costumsizeChapterPropsType) => {
  return (
    <div className="space-y-10">
      <div className="flex items-center gap-5">
        <div className="rounded-full bg-primary/10 p-2 text-primary">
          <LayoutDashboard size={20} />
        </div>

        <span className="text-lg font-bold text-foreground">
          Costumsize Your Chapter
        </span>
      </div>

      <div className="space-y-10">
        <EditChapterTitle initialData={lesson} />

        <EditChapterDescription initialData={lesson} />
      </div>
    </div>
  )
}

export default CostumsizeChapter