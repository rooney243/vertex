"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const Timezone = ({ value, onChange }: Props) => {
  const [editing, setEditing] = useState(false);

  return (
    <div className="flex items-center justify-between gap-8 border-b py-6">
      <div className="flex-1 space-y-2">
        <p className="text-sm font-medium">Timezone</p>

        {editing ? (
          <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="max-w-2xl">
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="Asia/Damascus">
                Damascus (UTC+03:00)
              </SelectItem>

              <SelectItem value="Europe/Berlin">
                Berlin (UTC+01:00 / UTC+02:00)
              </SelectItem>

              <SelectItem value="Europe/London">
                London (UTC+00:00 / UTC+01:00)
              </SelectItem>

              <SelectItem value="America/New_York">
                New York (UTC-05:00 / UTC-04:00)
              </SelectItem>

              <SelectItem value="America/Los_Angeles">
                Los Angeles (UTC-08:00 / UTC-07:00)
              </SelectItem>

              <SelectItem value="UTC">
                UTC
              </SelectItem>
            </SelectContent>
          </Select>
        ) : (
          <p className="text-sm text-muted-foreground">
            {value || "Not set"}
          </p>
        )}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setEditing((prev) => !prev)}
      >
        <Pencil className="mr-2 h-4 w-4" />
        {editing ? "Done" : "Edit"}
      </Button>
    </div>
  );
};

export default Timezone;