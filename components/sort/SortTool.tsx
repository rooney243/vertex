'use client'
import React from 'react'
import {  Pencil, Trash } from 'lucide-react';
import { Button } from '../ui/button';

const SortTool = () => {
  return (
  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">

    <Button variant="outline" className="flex-1">
      Add Lesson
    </Button>

    <div className="flex gap-1">
      
      <Button variant="outline" size="icon" onClick={()=>{console.log('true');
      }}>
        <Pencil />
      </Button>

      <Button variant="outline" size="icon">
        <Trash />
      </Button>
    </div>

  </div>
)
}

export default SortTool