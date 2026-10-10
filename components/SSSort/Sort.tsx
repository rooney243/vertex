
'use client';

import React, { useState, useMemo } from 'react';
import { DragDropProvider } from '@dnd-kit/react';
import { move } from '@dnd-kit/helpers';
import { Column } from './Column.js';
import { Item } from './Item.js';
import { Button } from '../ui/button.js';
import { orderFunction } from '@/actions/orderList/order-function.js';
import { useParams } from 'next/navigation.js';


type Lesson = {
  id: string;
  title: string;
  status: string;
  type: string;
};

type Chapter = {
  id: string;
  courseId: string;
  title: string;
  description: string | null;
  lessons?: Lesson[];
};

type SortProps = {
  data: Chapter[];
  isCreating: boolean;
};

export default function Sort({ data , isCreating }:SortProps) {



const { idCourse } = useParams<{ idCourse: string }>();
  const formatted = useMemo(() => {
  return data?.reduce<Record<string, {
    id: string;
    title: string;
    status: string;
    type: string;
    sectionId: string;
  }[]>>((acc, section) => {
    const key = section?.id ;

    acc[key] = (section?.lessons ?? []).map((lesson, i) => ({
      id: lesson.id ?? `${key}-lesson-${i}`,
      title: lesson.title,
      status: lesson?.status,
      type: lesson?.type,
      sectionId:section?.id,
    }));

    return acc;
  }, {});
}, [data]);

  // items (lessons per section)
  const [items, setItems] = useState(formatted);
  const [click, setClick] = useState(false);
        const [showInput, setShowInput] = useState(false);


  
  // ترتيب الأقسام
  const [columnOrder, setColumnOrder] = useState(
    () => Object?.keys(formatted)
  );


  // 🔥 تحويل للباك (فقط وقت الحاجة مش كل render)
  const toBackendFormat = () => {
    return columnOrder.map((sectionKey) => {
      const originalSection = data.find((s) => s.id === sectionKey)!;

      return {
        id: originalSection.id,
        title: originalSection?.title,
        lessons: items[sectionKey].map((lesson:Lesson) => ({
          id: lesson.id,
          title: lesson.title,
        })),
      };
    });
  };
const sectionTitles = Object.fromEntries(
  data.map(section => [section.id, section.title])
);

  const handleSave = async() => {
    const payload = toBackendFormat();

    await orderFunction(payload,idCourse)

    // fetch('/api/save', { method: 'POST', body: JSON.stringify(payload) })
    setClick(false)
};

  return (
          <>
           <DragDropProvider 
      onDragOver={(event) => {
        
        const { source } = event.operation;

        if (source?.type === 'column') return;

        setItems((prev) => move(prev, event));
      }}

      onDragEnd={(event) => {

                setClick(true)
        const { source } = event.operation;

        if (event.canceled || source?.type !== 'column') return;

        setColumnOrder((prev) => move(prev, event));
      }}
    >
  
      <div  className='space-y-2'>
       
        {/* زر حفظ (مهم) */}
        

        {columnOrder?.map((columnId, columnIndex) => (
          <Column key={columnId} id={columnId} setShowInput={setShowInput} showInput={showInput}  title={sectionTitles[columnId]} index={columnIndex}>
            {(items[columnId] ?? []).map((item, index) => (
              <Item
                key={item.id}
                item={item}
                index={index}
                column={columnId}
              />
            ))}
          </Column>
        ))}

      </div>
    </DragDropProvider>

     {/* EMPTY STATE */}
        {data?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 border border-dashed rounded-xl ">
            <p className="text-sm  italic">
              No chapters added yet.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Start building your course structure.
            </p>
          </div>
        )}

        {/* HELP TEXT */}
        <div className='flex justify-between items-center mt-4'>
            {!isCreating && data.length > 0 && (
          <p className="text-xs text-muted-foreground  italic">
            Drag and drop chapters to reorder them.
          </p>

        )}
          {click && (
    <Button size={'sm'} onClick={handleSave}>
      Save Changes
    </Button>
  )}
        </div>
          </>
  );
}