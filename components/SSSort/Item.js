'use client'

import React from 'react';
import { useSortable } from '@dnd-kit/react/sortable';
import { GripVertical, Pencil, Trash2 } from 'lucide-react';
import EditAssignment from '../dashboard/Teacher/EditAssignment/EditAssignment';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { deleteLesson } from '@/actions/teacher/lesson/delete-lesson';
import { toast } from 'sonner';

export function Item({ item, index, column }) {
  const { ref, isDragging, handleRef } = useSortable({
    id: item?.id,
    index,
    type: 'item',
    accept: 'item',
    group: column
  });

  const router = useRouter();

  const submitDeleteHandler = async () => {
    const deletLesson = await deleteLesson(item?.id, item?.type);
    toast.error(deletLesson, 'bottom-right');
  };

  return (
    // <button className="Item" ref={ref} data-dragging={isDragging}>
    //   {item?.title}
    // </button>
    <div
      ref={ref}
      className="flex items-center gap-x-2 border-b border-border pl-6 text-sm text-foreground"
    >
      <div
        ref={handleRef}
        className={cn(
          "cursor-grab rounded-l-md py-2 transition hover:bg-muted",
          item?.type && "hover:bg-primary/10"
        )}
      >
        <GripVertical className="h-5 w-5 text-muted-foreground" />
      </div>

      <span className="flex-1 px-2 font-medium text-foreground">
        {item?.title}
      </span>

      <div className="ml-auto flex items-center gap-x-2 pr-2">
        <div
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-bold",
            item?.status === 'PUBLISHED'
              ? "bg-primary/10 text-primary"
              : "bg-muted text-muted-foreground"
          )}
        >
          {item?.status} {/* replace the type with is published */}
        </div>

        <div
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-bold",
            item?.type === 'lesson'
              ? "bg-primary/10 text-primary"
              : "bg-muted text-muted-foreground"
          )}
        >
          {item?.type === 'lesson' ? "lesson" : "project"}
        </div>

        {item?.type === 'project' ? (
          <EditAssignment
            initialData={{
              id: item?.id,
              title: item?.title,
              fileURL: item?.fileURL
            }}
          />
        ) : (
          <Pencil
            className="h-4 w-4 cursor-pointer text-foreground transition hover:opacity-75"
            onClick={() => {
              router.push(`/lessons/${item?.id}`);
            }}
          />
        )}

        <Trash2
          className="h-4 w-4 cursor-pointer text-foreground transition hover:text-destructive hover:opacity-75"
          onClick={submitDeleteHandler}
        />
      </div>
    </div>
  );
}