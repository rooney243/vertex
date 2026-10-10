"use client";

import React, {  useState } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { toast } from "sonner";

import { orderFunction } from "@/actions/orderList/order-function";
import { CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import ItemCategory from "./ItemCategory";

interface propsType{
  initaialCategories:{
      id:string
        title:string
        subCategories:{
          id:string,
          title:string}[]
}[]
  }
const ListCategories = ({ initaialCategories }:propsType) => {

  const [categories, setCategories] = useState([...initaialCategories]);
  const [hasChanged, setHasChanged] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);


  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  // =========================
  // SAVE ORDER TO BACKEND
  // =========================
  const onReorder = async () => {
    try {
      setIsUpdating(true);

      const bulkUpdateData = categories.map((item, index) => ({
        id: item.id,
        order: index,
      }));

      await orderFunction(bulkUpdateData, "lesson");

      setHasChanged(false);
    } catch {
      toast.error("Something went wrong", {
        position: "bottom-right",
      });
    } finally {
      setIsUpdating(false);
    }
  };


  const onDragEnd = ({ active, over }:DragEndEvent) => {
    if (!over) return;

    // 🔵 CATEGORY MOVE
    const isCategoryMove = categories.some((c) => c.id === active.id);

    if (isCategoryMove) {
      setCategories((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });

      setHasChanged(true);
      return;
    }

    // 🔴 SUBCATEGORY MOVE
    let sourceCat:{id:string,title:string}={
      id:'',
      title:''
    }
    
    let targetCat:{id:string,title:string}={
      id:'',
      title:''
    }
    
    let draggedItem={
      id:'',
      title:''
    };

    categories.forEach((cat) => {
      const found = cat.subCategories?.find((i) => i.id === active.id);
      if (found) {
        sourceCat = cat;
        draggedItem = found;
      }

      const overFound = cat.subCategories?.find((i) => i.id === over.id);
      if (overFound) {
        targetCat = cat;
      }
    });

    if (!sourceCat || !targetCat) return;

    const newCategories = categories.map((cat) => {
      // remove from source
      if (cat.id === sourceCat.id) {
        return {
          ...cat,
          subCategories: cat.subCategories.filter(
            (i) => i.id !== active.id
          ),
        };
      }

      // add to target
      if (cat.id === targetCat.id) {
        return {
          ...cat,
          subCategories: [
            ...cat.subCategories,
            {
              ...draggedItem,
              categoryId: targetCat.id,
            },
          ],
        };
      }

      return cat;
    });

    setCategories(newCategories);
    setHasChanged(true);
  };


  return (
    <>
      {/* HEADER */}
      <div className="flex items-center gap-3 mb-4">
        <CardTitle className="text-lg">Section Chapters</CardTitle>

        {hasChanged && (
          <Button
            onClick={onReorder}
            disabled={isUpdating}
            size="sm"
            className="h-7 bg-emerald-600 hover:bg-emerald-700 text-[11px]"
          >
            {isUpdating ? "Saving..." : "Save order"}
          </Button>
        )}
      </div>

      {/* LIST */}
      <div
        className={cn(
          "relative w-full pr-2 custom-scrollbar",
          categories?.length > 5 &&
            "max-h-62.5 overflow-y-auto overflow-x-hidden"
        )}
      >
        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          <div className="space-y-3">
            {categories?.map((ch) => (
              <div key={ch.id}>
                <ItemCategory category={ch} />

                            </div>
            ))}
          </div>
        </DndContext>
      </div>
    </>
  );
};

export default ListCategories;