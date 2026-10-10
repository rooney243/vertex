"use client";


import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { cn } from "@/lib/utils";
import SubCategoryDialog from "../SubCategoryDialog";
import ItemSubCategory from "./ItemSubCategory";


interface ListCategoryType{
  subCategories:{
    id:string
    title:string
  }[]
  categoryId:string
}
const ListSubCategory = ({ subCategories ,categoryId}:ListCategoryType) => {
  // Sensors


  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  // Drag handler
  const onDragEnd = (event:DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = subCategories?.findIndex((i) => i.id === active.id);
    const newIndex = subCategories?.findIndex((i) => i.id === over.id);

     arrayMove(subCategories, oldIndex, newIndex);

  };

  return (
    <div
      className={cn(
        "relative w-full pr-2 custom-scrollbar",
        subCategories?.length > 5 && "max-h-62.5 overflow-y-auto"
      )}    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
      >
        <SortableContext
          items={subCategories?.map((i) => i.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex w-full items-center justify-between p-3">
                <h3 className="text-sm font-semibold ">
                  Sub Categories
                </h3>


                <SubCategoryDialog  categoryId={categoryId}/>
          </div>
          <div className="space-y-3 px-3">
            {subCategories && subCategories?.map((ch) => (


              <ItemSubCategory key={ch.id} {...ch} />
             
            ))}
            {subCategories?.length===0 && <div className="p-4">no cataegories added yet</div>}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default ListSubCategory;