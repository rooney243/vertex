'use client';

import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { addSection } from '@/actions/teacher/section/add-section';
import { getSection } from '@/actions/teacher/section/get-section';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { useParams } from 'next/navigation';
import Sort from '@/components/SSSort/Sort';
import { useCourseStore } from '@/store/course-store';

type Chapter  = {
  id: string;
  courseId: string;
  title: string;
  description: string | null;
};

type Props = {
  initialData: Chapter[];
};

export default function EditCourseChapter({ initialData }: Props) {
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [chapters, setChapters] = useState<Chapter[]>(initialData||[]);

  const { idCourse } = useParams();

const {courseId}=useCourseStore()
  // ➜ Add section
  const submitAddSection = async () => {
    try {
      const newSection = await addSection({
        courseId: idCourse as string ?? courseId,
        title,
      });

      const sectionAdded = await getSection(newSection);

        if(!sectionAdded)
          return 
        
      setChapters((prev) => {
        const exists = prev.some((s) => s.id === sectionAdded.id);
        if (exists) return prev;

        return [...prev, sectionAdded];
      });

      setTitle('');
      setIsCreating(false);
    } catch (err) {
      console.error(err);
    }
  };

  // ➜ Save order to DB
  // const onReorder = async () => {
  //   try {

  //     const bulkUpdate = chapters.map((ch, index) => ({
  //       sectionId: ch.id,
  //       order: index,
  //     }));

  //     await orderFunction(bulkUpdate, 'section');

  //   } catch  {
  //     toast.error('Something went wrong',{position:"bottom-right"});
  //   } finally {
  //   }
  // };

  return (
    <Card className="shadow-sm h-fit">
      <CardHeader className="flex  flex-row items-start justify-between space-y-0">
        <div>
          <div className="flex items-center gap-3">
            <CardTitle className="text-lg">Course Sections</CardTitle>

            {/* {hasChanged && (
              <Button
                onClick={onReorder}
                size="sm"
                className="h-7 bg-emerald-600 hover:bg-emerald-700 text-[11px]"
              >
                Save order
              </Button>
            )} */}
          </div>

          <CardDescription className="mt-1">
            Organize your course chapters and lessons.
          </CardDescription>
        </div>

        <Button
          onClick={() => setIsCreating(!isCreating)}
          variant="ghost"
          size="sm"
          className="flex items-center gap-2"
        >
          {isCreating ? 'Cancel' : (
            <>
              <PlusCircle className="h-4 w-4" />
              Add chapter
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent>
        {/* CREATE INPUT */}
        {isCreating && (
          <div className="space-y-4 p-4  rounded-xl border mb-6">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Advanced React Patterns"
              className=""
            />

            <div className="flex justify-end">
              <Button
                disabled={!title}
                onClick={submitAddSection}
                size="sm"
              >
                Create Chapter
              </Button>
            </div>
          </div>
        )}
         

        {/* DRAG & DROP LIST */}
        {!isCreating && (
            <Sort  data={chapters}  isCreating={isCreating}/>
                 )}

       
      </CardContent>
    </Card>
  );
}