"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function CourseSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleSearch() {
    if (!query.trim()) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("query", query.trim());

    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <section className="mx-3 rounded-xl bg-muted/40 px-4 py-6 sm:mx-5 sm:px-6 sm:py-8 lg:mx-6 lg:py-10">
      <div className="w-full max-w-2xl space-y-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Explore Courses
          </h1>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Discover courses and find the right one for your goals.
          </p>
        </div>

        <div className="relative w-full">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search courses..."
            className="h-11 w-full bg-background pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
        </div>
      </div>
    </section>
  );
}