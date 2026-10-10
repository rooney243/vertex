import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface Enrollment {
  id: string;
  courseId: string;
  enrollmentDate: Date | string;
  status: string;
  completedLessons: number;
  totalLessons: number;
  progress: number;
  course?: {
    id: string;
    image: string;
    title: string;
  }; 
}

export function UserEnrollmentsTable({ enrollments }: { enrollments: Enrollment[] }) {

  if (!enrollments || enrollments.length === 0) {
    return (
      <p className="text-muted-foreground text-sm p-4 text-center">
        This user is not enrolled in any courses yet.
      </p>
    )
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'enrolled':
      case 'active':
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400"
      case 'completed':
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-400"
      case 'cancelled':
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-center">Course Name</TableHead>
            <TableHead className="text-center">Enrollment Date</TableHead>
            <TableHead className="text-center w-[200px]">Course Progress</TableHead>
            <TableHead className="text-center">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {enrollments.map((enroll) => (
            <TableRow key={enroll.id}>
              
              {/* 1. اسم الكورس موسط */}
              <TableCell className="text-center font-medium text-sm capitalize">
                {enroll.course?.title || "Unknown Course"}
              </TableCell>
              
              {/* 2. تاريخ التسجيل موسط */}
              <TableCell className="text-center text-sm text-muted-foreground">
                {new Date(enroll.enrollmentDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </TableCell>
              
              {/* 3. شريط التقدم موسط مع الحسبة والشرط الخاص بالصفر */}
              <TableCell className="text-center">
                <div className="flex flex-col gap-1.5 items-center w-full">
                  <Progress value={enroll.progress} className="h-1.5 w-full" />
                  <div className="flex justify-between items-center w-full text-[11px] text-muted-foreground">
                    <span>{enroll.progress}%</span>
                    <span className="font-mono">
                      {enroll.completedLessons === 0 ? "0" : `${enroll.completedLessons}/${enroll.totalLessons}`}
                    </span>
                  </div>
                </div>
              </TableCell>

              {/* 4. الحالة موسطة */}
              <TableCell className="text-center">
                <Badge variant="outline" className={getStatusBadgeVariant(enroll.status)}>
                  {enroll.status}
                </Badge>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}