'use client'
import { useSortable } from '@dnd-kit/react/sortable';
import { Check, ChevronDown, GripVertical, Pencil, Trash } from 'lucide-react';
import { useState } from 'react';
import SortContent from './SortContent';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { sectionTitleSchema } from '../dashboard/Teacher/EditSection/SectionValidationSchema'; 
import { updateSection } from '@/actions/teacher/section/edit-section';
import { deleteSection } from '@/actions/teacher/section/delete-section';
import { AddLessonDialog } from './AddLessonDialog';


interface SortablePropsType{
    item:{
        id:string
        title:string
        lessons:{
        id:string,
        title:string,
        type:string,
        fileURL:string,
        index:number,
        status:string,
        }[]
    }
    index :number
}
export default function Sortable({item, index}:SortablePropsType) {


    const [open, setOpen] = useState(false);
    const [showInput, setShowInput] = useState(false);
    const [title, setTitle] = useState(item.title);
      const [error, setError] = useState("")
    
  const {ref, handleRef} = useSortable({id:item.id, index});

const handleDelete=async()=>{

    await deleteSection(item.id)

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
        sectionId: item.id,
        title,
      })

       setShowInput(v=>!v)

    } catch (err) {
      console.error(err)
      setError("Something went wrong")
    }
  }



  return (
   <li ref={ref}
  className="item flex flex-col border border-slate-200 
  rounded-md  py-2 bg-white hover:bg-slate-50 cursor-pointer">
  <div className="flex items-center gap-2">
    
        <GripVertical  ref={handleRef} />

     {showInput ? (
            <div>
                            <Input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            autoFocus
                            className="flex-1"/>
                        
                        {error && (
                        <p className="text-sm text-red-500">
                            {error}
                        </p>
                        )}
                </div>
            ) : (
            <span
                className="flex-1"
                onClick={() => setOpen((v) => !v)}
            >
                {title}
            </span>
            )}

        <span className={`ml-auto transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
            <ChevronDown   onClick={() => setOpen((v) => !v)} />
        </span>
    </div>

  {open && (
    <div className="mt-2 text-sm text-slate-600 space-y-3">

        <SortContent content={item?.lessons}/>

        <div className="flex items-center px-2 justify-between gap-2 border-slate-100">


                <div className="flex gap-1 w-full justify-between">
                <AddLessonDialog idSection={item?.id} />
                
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

</li>
  );
}
