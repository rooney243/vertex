import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


interface viewDialogPropsType{
  submissions:{
      fileURL:string
      feedBack:string
      grade:number
      submissionDate:Date
  }[]
}
const ViewDialog = ({ submissions }:viewDialogPropsType) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          View
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Previous Submissions</DialogTitle>
          <DialogDescription>
            Review the student&apos;s previous submissions and feedback.
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-hidden rounded-lg border">
          <div className="grid grid-cols-[1fr_150px_90px] items-center gap-4 bg-muted/40 px-4 py-3 text-xs font-medium text-muted-foreground">
            <span>Submission</span>
            <span>Submitted</span>
            <span>Grade</span>
          </div>

          <div className="max-h-105 divide-y overflow-y-auto">
            {submissions?.map((submission,index) => (
              <div
                key={index}
                className="grid grid-cols-[1fr_150px_90px] items-center gap-4 px-4 py-3 transition-colors hover:bg-muted/30"
              >
                <div className="min-w-0">
                  <a
                    href={submission.fileURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium hover:underline"
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      View Solution
                    </span>
                  </a>

                  {submission.feedBack && (
                    <p
                      className="mt-1 truncate text-xs text-muted-foreground"
                      title={submission.feedBack}
                    >
                      {submission.feedBack}
                    </p>
                  )}
                </div>

                <span className="text-xs text-muted-foreground">
                  {new Intl.DateTimeFormat("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  }).format(new Date(submission.submissionDate))}
                </span>

                <span className="text-sm font-medium">
                  {submission.grade
                    ? `${submission.grade}/100`
                    : "Not graded"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <DialogClose asChild>
          <Button variant="outline" className="ml-auto">
            Close
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

export default ViewDialog