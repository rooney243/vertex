


"use client"

import {  createColumnHelper } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import { GradeAssignment } from "./DropdownMenu/GradeAssignment"
import ViewDialog from "./DropdownMenu/ViewDialog"
import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features"


type Submission = {
  id: string
  fileURL: string
  grade: number | string | null
  feedBack: string | null
  updatedAt: Date
  previousSubmissions: {
      fileURL:string
      feedBack:string
      grade:number
      submissionDate:Date
  }[]
  enrollment: {
    user?: {
      name: string
    }
  
  }
}

const columnHelper = createColumnHelper<DataTableFeatures, Submission>()

export const columns = columnHelper.columns([
  columnHelper.accessor(
    row =>
      row.enrollment?.user?.name ||
      "Unknown Student",
    {
      id: "studentName",
      header: "Student",
    }
  ),

  columnHelper.accessor("fileURL", {
    header: "Submission File",

    cell: ({ getValue }) => {
      const fileURL = getValue()

      return (
        <a
          href={fileURL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:underline flex items-center gap-1"
        >
          📄 View Solution
        </a>
      )
    },
  }),

  columnHelper.display({
    id: "gradeAction",
    header: "Grade",

    cell: ({ row }) => {
      const submission = row.original
      const grade = submission.grade

      if (grade !== null && grade !== "") {
        return (
          <Badge className="bg-emerald-500 hover:bg-emerald-600">
            {grade} / 100
          </Badge>
        )
      }

      return <GradeAssignment submissionId={submission.id} />
    },
  }),

  columnHelper.accessor("feedBack", {
    header: "Feedback",

    cell: ({ getValue }) => {
      const feedback = getValue()
      const hasFeedback = feedback?.trim() !== ""

      return (
        <div className="max-w-50">
          {hasFeedback ? (
            <p
              className="text-sm text-slate-600 truncate italic"
              title={feedback ?? ''}
            >
              &#34;{feedback}&#34;
            </p>
          ) : (
            <span className="text-xs text-slate-400 italic">
              No feedback yet
            </span>
          )}
        </div>
      )
    },
  }),

  columnHelper.accessor("updatedAt", {
    header: "Submitted At",

    cell: ({ getValue }) => {
      const date = getValue()

      if (!date) return "-"

      return (
        <span className="text-xs text-muted-foreground">
          {new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date(date))}
        </span>
      )
    },
  }),

  columnHelper.display({
    id: "previousSubmissions",
    header: "Previous Submissions",

    cell: ({ row }) => {
      const previousSubmissions =
        row.original.previousSubmissions ?? []

      if (previousSubmissions.length === 0) {
        return (
          <span className="text-sm text-muted-foreground">
            —
          </span>
        )
      }

      return (
        <ViewDialog submissions={previousSubmissions} />
      )
    },
  }),
])