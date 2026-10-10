'use client';
import { useState, type FormEvent } from 'react';
import { FileText, Pencil, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Field, FieldGroup } from '@/components/ui/field';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { updateLesson } from '@/actions/teacher/lesson/edit-lesson';

import { assignmentTitleSchema } from './AssignmentValidationSchema';
import { toast } from "sonner";


interface EditAssignmentPropsType{
 initialData:{
  id:string
  title:string
  attachment:string
 } 
}
export default function EditAssignment({ initialData }:EditAssignmentPropsType) {

  const [title, setTitle] = useState(initialData?.title || '');
  const [fileURL, setFileURL] = useState(initialData?.attachment || '');
  const [file, setFile] = useState<File | null>(null);
  const [isPublish, setIspublish] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    const result = assignmentTitleSchema.safeParse({ title });

    if (!result.success) {
      setError(result.error.issues[0]?.message || "Invalid title");
      return false;
    }

    setError('');
    return true;
  };

  const sumbmitAssignmentHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fix validation errors");
      return;
    }

        let status:'DRAFT'|'PENDING'='DRAFT'

        if(!isPublish)
        {
          status='PENDING'
        }

        if(!file)
          return 

    const updatedData = {
      id: initialData?.id,
      title,
      status,
      type:'project' as 'project' | 'lesson',
      attachment: file,
    };

    
    try {
      const updatedAssignment = await updateLesson(updatedData);

      setFile(null);
      setFileURL(updatedAssignment.attachment || '');

      toast.success("Assignment updated successfully");
    } catch  {
      toast.error("Something went wrong");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Pencil className="w-4 h-4 cursor-pointer hover:opacity-75 transition" />
      </DialogTrigger>

      <DialogContent className="p-5">
        <DialogHeader className="space-y-1">
          <DialogTitle>Assignment Setup</DialogTitle>
          <DialogDescription>
            Update the assignment title, then save your changes.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={sumbmitAssignmentHandler}>
          <FieldGroup className='my-5'>

            {/* TITLE */}
            <Field>
              <Label>Assignment Title</Label>
              <Input
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError('');
                }}
                className="bg-white h-9"
                placeholder="Enter title..."
              />

              {error && (
                <p className="text-sm text-red-500 mt-1">
                  {error}
                </p>
              )}
            </Field>

            {/* FILE */}
            <Field>
              <Label>Assignment File</Label>

              <div className="flex items-center gap-2">
                {fileURL && !file && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => window.open(fileURL)}
                    className="flex-1"
                  >
                    <FileText className="h-3.5 w-3.5 text-blue-500" />
                    Current file
                  </Button>
                )}

                        <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                      />

                      <Button asChild variant="outline" className="flex-1">
                        <label htmlFor="file-upload" className="cursor-pointer flex items-center justify-center gap-1.5">
                          <Upload className="h-3.5 w-3.5" />
                          {file ? file.name : "Choose file"}
                        </label>
                      </Button>
              </div>
            </Field>

            {/* PUBLISH */}
            <Field className="flex-row items-center">
              <Switch
                checked={isPublish}
                onCheckedChange={setIspublish}
              />
              <Label>Publish Assignment</Label>
            </Field>

          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>

            <Button type="submit">
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}