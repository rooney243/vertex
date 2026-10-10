import { Button } from "@/components/ui/button";
import { FileText, Lock } from "lucide-react";
import Link from "next/link";


interface AttachmentWatchLessonPropsType{
 lessonId:string 
 open:boolean  
    attachment:string
    isEnrolled:boolean
}

const AttachmentWatchLesson = ({lessonId ,attachment,isEnrolled  ,open }:AttachmentWatchLessonPropsType) => {
const canTakeExam = isEnrolled && open;
return (
<div className="w-full flex items-center justify-center gap-48 bg-muted/50 border-y border-border px-6 py-4 mt-1">

  
  <a 
    href={attachment} 
    download 
    target="_blank"
    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-all"
  >
    <div className="bg-card border border-border p-2 rounded-md shadow-sm">
      <FileText size={18} className="text-primary" />
    </div>
    <div className="flex flex-col">
      <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
        Download
      </span>

      <span className="text-sm font-bold text-foreground">
        Attachment
      </span>
    </div>
  </a>

<Button
  variant={canTakeExam ? "default" : "secondary"}
  disabled={!canTakeExam}
  asChild={canTakeExam}
>
  {canTakeExam ? (
    <Link href={`/lesson/${lessonId}/exam`}>
      <span>Go to Exam</span>
      <span className="text-lg">→</span>
    </Link>
  ) : (
    <div className="flex items-center gap-3">
      <span>Go to Exam</span>
      <Lock className="h-4 w-4" />
    </div>
  )}
</Button>

</div>);
};

export default AttachmentWatchLesson;