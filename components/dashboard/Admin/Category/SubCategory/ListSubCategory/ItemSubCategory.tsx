"use client";

import { GripVertical, Trash2 } from "lucide-react";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import { cn } from "@/lib/utils";
import { deletSubCategory } from "@/actions/admin/subCategory/delete-sub-category";
import EditDialog from "./EditDialog";

const ItemSubCategory = ({  title ,id }:{title:string,id:string}) => {

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
  };

  const submitDeleteHandler = async () => {
     await deletSubCategory(id);
    
  };

  // const isPublished = category?.isPublished;

  return (

   <div
  ref={setNodeRef}
  style={style}
  className={cn(
    "border rounded-lg overflow-hidden ",
    isDragging && "opacity-50"
  )}
>

  <div className="flex items-center gap-3 p-4  border-b">
    <div
      {...attributes}
      {...listeners}
      suppressHydrationWarning
      className="cursor-grab "
    >
      <GripVertical className="w-5 h-5" />
    </div>

    <h2 className="font-semibold  flex-1">
      {title}
    </h2>

   

    < EditDialog   idDialog={id}  />

    <Trash2
      className="w-4 h-4 cursor-pointer hover:text-red-600"
      onClick={submitDeleteHandler}
    />
  </div>


</div>
  );
};

export default ItemSubCategory;