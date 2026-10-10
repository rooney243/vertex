import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Eye } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { updateSubmission } from "@/actions/submission/edit-submission"

const gradeSchema = z.object({
  grade: z.string().min(1, "Grade is required").refine((val) => {
    const num = parseInt(val);
    return !isNaN(num) && num >= 0 && num <= 100;
  }, "Grade must be a number between 0 and 100"),
  feedback: z.string().optional(),
});

type GradeForm = z.infer<typeof gradeSchema>;

export function GradeAssignment({ submissionId }: { submissionId: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<GradeForm>({
    resolver: zodResolver(gradeSchema),
  });

  const onSubmit = async (data: GradeForm) => {

    const submission={id:submissionId,grade:data.grade,feedBack: data.feedback}

    try {
      await updateSubmission(submission || "");
      reset();

      // Optionally close the dialog or show success message
    } catch (error) {
      console.error("Failed to grade submission:", error);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 flex items-center gap-2">
          <Eye className="h-4 w-4" />
          Grade
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Grade Assignments</DialogTitle>
          <DialogDescription>
            Set the grade and provide feedback for the student&apos;s work. Click save to finalize the evaluation.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <Label htmlFor="grade" className="text-sm font-semibold">
                Grade (out of 100)
              </Label>
              <Input
                id="grade"
                type="number"
                placeholder="e.g. 85"
                min="0"
                max="100"
                {...register("grade")}
                className="col-span-3"
              />
              {errors.grade && (
                <p className="text-red-500 text-sm">{errors.grade.message}</p>
              )}
            </Field>
            <Field>
              <Label htmlFor="feedback" className="text-sm font-semibold">
                Feedback
              </Label>
              <Textarea
                id="feedback"
                placeholder="Write your comments to the student here..."
                className="min-h-25 resize-none"
                {...register("feedback")}
              />
              <p className="text-[10px] text-muted-foreground italic">
                Your feedback helps the student understand their performance.
              </p>
            </Field>
          </FieldGroup>
          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}