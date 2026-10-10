'use client'
import React, { useState } from 'react';
import {CollisionPriority} from '@dnd-kit/abstract';
import {useSortable} from '@dnd-kit/react/sortable';
import { Check, ChevronDown, GripVertical, Pencil, Trash } from 'lucide-react';
import { AddLessonDialog } from '../sort/AddLessonDialog';
import { Button } from '../ui/button';
import { sectionTitleSchema } from '../dashboard/Teacher/EditSection/SectionValidationSchema';
import { updateSection } from '@/actions/teacher/section/edit-section';
import { deleteSection } from '@/actions/teacher/section/delete-section';
import { Input } from '../ui/input';
import { toast } from 'sonner';

export function Column({title,children, id, index,showInput, setShowInput}) {



const [inputTitle, setInputTitle] = useState(title)
    const [open,setOpen]=useState(false)

      const [error, setError] = useState('');

  const {ref,handleRef} = useSortable({
    id,
    index,
    type: 'column',
    collisionPriority: CollisionPriority.Low,
    accept: ['item', 'column'],
  });



const handleDelete=async()=>{

const deelete=    await deleteSection(id)
toast.error(deelete,'right-bottom')
}

const handleSave = async () => {




    // 🔥 validation
    const validation = sectionTitleSchema.safeParse({ title })

    if (!validation.success) {
      setError(validation.error.issues[0].message)
      return
    }

    setError("")

    try {
     
      await updateSection({
        sectionId: id,
        title:inputTitle,
      })

       setShowInput(v=>!v)

    } catch (err) {
      console.error(err)
      setError("Something went wrong")
    }
  }





  return (
    <div className=" flex flex-col border  
     cursor-pointer" ref={ref}>
        <div className={`flex items-center gap-2 p-3  ${open && 'border-b'}`} >
            <GripVertical ref={handleRef}/>
        
        {showInput?
              <Input
            value={inputTitle}
            onChange={(e) => {

                setInputTitle(e.target.value)
              // setSectionTitle(e.target.value)
            }}
            className="border rounded px-2 py-1"
          />
        
            :<span className="flex-1 px-2 font-medium">{inputTitle}</span>  
            }
            <span className={`ml-auto transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
                        <ChevronDown   onClick={() => setOpen((v) => !v)} />
            </span>
        </div>
            {open&& <div >{children}</div>}
     
        
        {open && (
            <div className=" p-3 text-sm text-slate-600 space-y-3">
        
                {/* <SortContent content={item?.lessons}/> */}
        
                <div className="flex items-center px-2 justify-between gap-2 border-slate-100">
        
        
                        <div className="flex gap-1 w-full justify-between">
                        <AddLessonDialog idSection={id} />
                        
                        { !showInput ? 
                        <Button variant="outline" size="icon" 
                            onClick={()=>{setShowInput(v=>!v)}}>
                            
                            <Pencil />
                        
                        </Button>:
                        <Button variant="outline" size="icon" 
                        onClick={handleSave }>        
                        
                            <Check 
                            />
                        
                        </Button>}
        
                        <Button variant="outline" size="icon" onClick={handleDelete} >
                            <Trash />
                        </Button>
                        </div>
        
                </div>
            </div>)}
        
        
    </div>
  );
}