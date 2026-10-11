"use client";

import { Button } from "@/components/ui/button";
import FilterSheet from "./CourseFilters/FilterSheet";
import { useRouter, useSearchParams } from "next/navigation";

interface categoryTabsPropsType {
  tabs: {
    id: string;
    title: string;
  }[];
  filters: {
    subCategories: {
      id: string;
      title: string;
    }[];
    tags: {
      id: string;
      title: string;
    }[];
    hasFreeCourses: boolean;
    hasPaidCourses: boolean;
  };
}

export default function CategoryTabs({
  tabs,
  filters,
}: categoryTabsPropsType) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const router = useRouter();

  const handleCategory = (categoryId: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("category", categoryId);
    params.delete("page");

    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex min-w-0 items-center gap-2">
      <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-2">
        {tabs.map((cat) => (
          <Button
            key={cat.id}
            onClick={() => handleCategory(cat.id)}
            variant={cat.id === category ? "default" : "outline"}
            className="shrink-0 rounded-full"
          >
            {cat.title}
          </Button>
        ))}
      </div>

      <div className="shrink-0">
        <FilterSheet filters={filters} />
      </div>
    </div>
  );
}