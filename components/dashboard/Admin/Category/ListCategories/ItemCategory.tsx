"use client";

import {  Trash2 } from "lucide-react";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import { cn } from "@/lib/utils";
import ListSubCategory from "../SubCategory/ListSubCategory/ListSubCategory";
import { deleteCategory } from "@/actions/admin/category/delete-category";
import EditDialog from "./EditDialog";

interface categoryType{
  id:string
  title:string
  subCategories:{
    id:string
    title:string
  }[]
}

const ItemCategory = ({ category }:{category:categoryType}) => {

  const {  setNodeRef, transform, transition, isDragging } =
    useSortable({ id: category?.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 0,
  };


  const submitDeleteHandler = async () => {
    await deleteCategory(category?.id);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        " border rounded-md mb-3 shadow-sm",
        isDragging && "opacity-60"
      )}
    >
      {/* MAIN ROW */}
      <div className="flex items-center gap-x-3 p-3">
        {/* Drag handle */}
       

        {/* Title */}
        <span className="flex-1 font-medium ">
          {category?.title}
        </span>


        {/* Actions */}
        <div className="flex items-center gap-x-2 ml-2">
          <EditDialog idDialog={category?.id} />

          <Trash2
            className="w-4 h-4 cursor-pointer  hover:text-red-500 transition"
            onClick={submitDeleteHandler}
          />
        </div>


      </div>

      {/* SUB CATEGORIES */}

        <div className="border-t   py-2">

                  <ListSubCategory
                                  subCategories={category?.subCategories}
                                  categoryId={category?.id}
                                />
                
        </div>
      
    </div>
  );
};

export default ItemCategory;