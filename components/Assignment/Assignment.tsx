"use client";

import React, {  useState } from 'react';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';
import { useParams } from 'next/navigation';
import { addSubmission } from '@/actions/submission/add-submission';
import { toast } from 'sonner';

interface projectDataType {
    title: string, // العنوان الثابت للمشروع
    attachment:string | null,
    order:number
  };

const Assignment = ({projectData}:{projectData:projectDataType}) => {
  const [file, setFile] = useState<File | null>(null);;
  const [isUploading, setIsUploading] = useState(false);

const { assignmentId } = useParams<{ assignmentId: string }>();  

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return toast.error("Please select a file first",{position:"bottom-right"});

    setIsUploading(true);
    
    // API logic for Prisma

    const assignmentData={
          assignmentId,
          file,
          submissionDate: Date.now(),
          lessonOrder:projectData?.order
    }

      await addSubmission(assignmentData)
    
    
    setTimeout(() => {
      setIsUploading(false);
      toast.success("Submitted successfully! ",{position:"bottom-right"});
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-card shadow-2xl rounded-3xl border border-border">
      {/* Dynamic Title (Already known, no need to input) */}
      <div className="mb-8 text-left border-b border-border pb-6">
        <h2 className="text-3xl font-extrabold text-foreground">{projectData.title}</h2>
       
      </div>

      {/* Project Question Display */}
      <div className="mb-10 p-6 bg-primary/5 rounded-2xl border border-primary/20">
        <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
          Requirement
        </h3>

        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          Please complete the tasks mentioned in the PDF and upload your source code as a ZIP file.
        </p>

        <Button
          variant={'default'}
          asChild
        >
   
          <a 
            href={projectData?.attachment ?? ''} 
            download
          >
            <Download />
            Download Question File
          </a>
        </Button>
      </div>

      <form onSubmit={handleUpload} className="space-y-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-foreground ml-1">
            Upload Your Work
          </label>

          <div className="relative group border-2 border-dashed border-border rounded-2xl p-12 transition-all hover:border-primary hover:bg-muted/50 bg-card text-center cursor-pointer">
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              accept='.zip'
              onChange={(e:React.ChangeEvent<HTMLInputElement>) => setFile(e.target.files?.[0] ?? null)}
            />

            <div className="flex flex-col items-center gap-3">
              <div className="p-4 bg-muted rounded-full group-hover:bg-primary/10 transition-colors">
                <svg
                  className="h-8 w-8 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>

              <p className="text-muted-foreground font-medium">
                {file ? file?.name : "Select your solution file"}
              </p>
            </div>
          </div>
        </div>

        <Button
          variant={'default'} 
          type="submit" 
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Submit My Project"}
        </Button>
      </form>
    </div>
  );
};

export default Assignment;