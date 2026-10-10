"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter, useSearchParams } from "next/navigation";

const SelectSort = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPeriod = searchParams.get("sort") || "enroll";

  const handleChange = (period: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("sort", period);

    router.push(`?${params.toString()}`);
  };

  const items = [
    { label: "Most Enrolled", value: "enroll" },
    { label: "Highest Rated", value: "rated" },
    { label: "Highest Revenue", value: "revenue" },
  ];

  return (
    <Select value={currentPeriod}  onValueChange={handleChange}>
      <SelectTrigger  className="w-full max-w-48">
        <SelectValue placeholder="Select type" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>Period</SelectLabel>

          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default SelectSort;