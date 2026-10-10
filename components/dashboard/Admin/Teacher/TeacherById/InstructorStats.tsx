import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

type Props = {
  cvFile:string,
  createdAt:Date,
  approvalDate:Date,};

export default function InstructorStats({   cvFile,
  createdAt,
  approvalDate, }: Props) {
  return (
<div className="space-y-2">

  <Separator />

  <div className="flex items-center justify-between text-xs">

    {/* CV LINK */}
    <Link
      href={cvFile}
      target="_blank"
      className="text-blue-600 hover:text-blue-800 transition font-medium"
    >
      View CV
    </Link>

    {/* DATES */}
    <div className="flex items-center gap-2">

      <Badge variant="secondary" className="text-[10px] px-2 py-0">
        Created: {new Date(createdAt).toLocaleDateString()}
      </Badge>

      {approvalDate && (
        <Badge variant="default" className="text-[10px] px-2 py-0">
          Approved: {new Date(approvalDate).toLocaleDateString()}
        </Badge>
      )}

    </div>

  </div>
</div>  );
}