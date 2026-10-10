'use client'
import React from 'react'
import Sortable from './Sortable';


interface SortPropsType{
  items: {
        id:string
        title:string
        lessons:{
        id:string,
        title:string,
        type:string,
        fileURL:string
        index:number
        status:string
        }[]
    }[]
}
const Sort = ({items}:SortPropsType) => {




  return (
    
    <ul className='flex flex-col gap-1 max-w-full'>
     
      {items.map((i, index) =>
        <Sortable key={index} item={i} index={index} />
      )}


    </ul>
     )}

export default Sort