import { Card, CardContent } from "@/components/ui/card";

export default function InstructorDates({
  createdAt,
  approvalDate,
}: any) {
  return (
    <Card>
      <CardContent className="p-4 flex gap-6 text-sm">

        <div>
          <p className="text-muted-foreground">Created</p>
          <p>{new Date(createdAt).toLocaleDateString()}</p>
        </div>

        {approvalDate && (
          <div>
            <p className="text-muted-foreground">Approved</p>
            <p>{new Date(approvalDate).toLocaleDateString()}</p>
          </div>
        )}

      </CardContent>
    </Card>
  );
}