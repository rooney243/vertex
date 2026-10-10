import React from 'react'
import { ToggleGroupSpacing } from './ToggleGroupSpacing'
import { SelectDemo } from './SelectDemo'

interface FilterPropsType{
tags:{
    id:string
    title:string
  }[]
}


const Filter = ({tags}:FilterPropsType) => {
  return (
    <div className="px-4 items-center flex justify-between" >
        <ToggleGroupSpacing  tags={tags}/>
        <SelectDemo/>

    </div>
  )
}

export default Filter