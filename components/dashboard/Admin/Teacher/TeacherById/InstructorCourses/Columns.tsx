"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatDateInTimezone } from "@/lib/formatedDateInTimezone";
import { DataTableFeatures } from "@/components/dashboard/DataTable/data-table-features";

interface Course{
  id:string
  title:string
  status:string
  publishedAt:Date | null
  _count:{
    enrollments:number
  }
}

export const columns= (timezone:string):ColumnDef<DataTableFeatures,Course>[]=> [
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey:'students',
    header:'Students',
    cell: (({row})=>{
        return(row?.original._count.enrollments)
    }),
  },

  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      return (
        <Badge
          variant={status === "PUBLISHED" ? "default" : "secondary"}
          className="text-[10px]"
        >
          {status || "DRAFT"}
        </Badge>
      );
    },
  },
  {
      accessorKey: "publishedAt",
  header: "Published At",
  cell: ({ row }) => {
    const date = row.original.publishedAt;

    if (!date) return "-";

    return formatDateInTimezone(date, timezone);
  },
  }
,
  {
    id: "actions",
    header: "Action",
    cell: ({ row }) => {
      return (
        <Button size="sm" variant="ghost" asChild>
          <Link href={`/course/${row.original.id}`}>
            View
          </Link>
        </Button>
      );
    },
  },
  
];