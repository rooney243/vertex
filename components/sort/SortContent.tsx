import React from 'react'
import { ContentItem } from './ContentItem';
import { DragDropProvider } from '@dnd-kit/react';

interface SortContentPropsType{
  content:{
        id:string,
        title:string,
        type:string,
        fileURL:string,
        index:number,
        status:string,
        }[]
}
const SortContent = ({content}:SortContentPropsType) => {

  return (
    <DragDropProvider>
  <div className="text-slate-800 font-medium divide-y border-y divide-slate-200">
    {content.map((ch,index) => (
                    <ContentItem
                      key={ch.id}
                      {...ch}
                      index={index}
                    />
                  ))}
  </div>
  </DragDropProvider>
  )
}

export default SortContent