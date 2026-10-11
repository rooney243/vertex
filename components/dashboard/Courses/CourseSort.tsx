"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter, useSearchParams } from "next/navigation";

export default function CourseSort({
  totalCourses,
}: {
  totalCourses: number;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentSort = searchParams.get("sort") ?? "rating";

  const handleSort = (sortName: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("sort", sortName);
    params.delete("page");

    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{totalCourses}</span>{" "}
        courses found
      </p>

      <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-4">
        <span className="shrink-0 text-sm text-muted-foreground">
          Sort by:
        </span>

        <Select value={currentSort} onValueChange={handleSort}>
          <SelectTrigger className="w-full min-w-0 sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="enrolled">Most Enrolled</SelectItem>
            <SelectItem value="price">Price: Low to High</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}