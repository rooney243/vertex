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

const SelectDate = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPeriod = searchParams.get("revenue") || "year";

  const handleChange = (period: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("revenue", period);

    router.push(`?${params.toString()}`);
  };

  const items = [
    { label: "Year", value: "year" },
    { label: "Month", value: "month" },
  ];

  return (
    <Select value={currentPeriod} onValueChange={handleChange}>
      <SelectTrigger  className="w-full max-w-48">
        <SelectValue placeholder="Select period" />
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

export default SelectDate;