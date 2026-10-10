'use client'
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { cn } from '@/lib/utils';
import { useRouter } from "next/navigation";
import EditAssignment from "@/components/dashboard/Teacher/EditAssignment/EditAssignment";
import { deleteLesson } from "@/actions/teacher/lesson/delete-lesson";
import { useSortable } from "@dnd-kit/react/sortable";

interface propsType{
id:string,
title:string,
type:string,
fileURL:string,
index:number,
status:string,
}
export const ContentItem = ({ id, title, type, fileURL,status ,index }:propsType) => {
   

          const {ref, handleRef} = useSortable({id:id, index:index});

    const router=useRouter()


 const submitDeleteHandler=async()=>{

  
    await deleteLesson(id ,type) 
  }



  return (
    <div
  ref={ref}
  className={cn(
    "flex items-center gap-x-2 text-slate-700 text-sm",
  )}
>
      <div ref={handleRef} className={cn(
        "px-2 py-3 border-r border-slate-200 hover:bg-slate-300 rounded-l-md transition cursor-grab",
        type && "border-r-sky-200 hover:bg-sky-200"// replace the type with is published
      )}>
        <GripVertical className="h-5 w-5" />
      </div>
      <span className="flex-1 px-2 font-medium">{title}</span>
      <div className="ml-auto pr-2 flex items-center gap-x-2">
        <div className={cn("text-[10px] px-2 py-0.5 rounded-full font-bold", status ==='PUBLISHED' ? "bg-sky-500 text-white" : "bg-slate-500 text-white")}>
          {status}  {/* replace the type with is published */}
                  </div>
         <div className={cn("text-[10px] px-2 py-0.5 rounded-full font-bold", type ==='lesson' ? "bg-sky-500 text-white" : "bg-yellow-500 text-white")}>
          {type ==='lesson' ? "lesson" : "project"}
        </div>     
        
        {type==='project'?
        
        <EditAssignment initialData={{id,title,attachment:fileURL}}  />:

        <Pencil className="w-4 h-4 cursor-pointer hover:opacity-75 transition"
         onClick={()=>{router.push(`/lessons/${id}`)}} />}

          <Trash2 className="w-4 h-4  cursor-pointer hover:opacity-75 transition"  onClick={submitDeleteHandler} />
      </div>
    </div>
  );
};
