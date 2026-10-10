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

const DefaultLanguage = ({ value, onChange }: Props) => {
  const [editing, setEditing] = useState(false);

  return (
    <div className="flex items-center justify-between gap-8 border-b py-6">
      <div className="flex-1 space-y-2">
        <p className="text-sm font-medium">Default Language</p>

        {editing ? (
          <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="max-w-2xl">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">Arabic</SelectItem>
              <SelectItem value="de">German</SelectItem>
            </SelectContent>
          </Select>
        ) : (
          <p className="text-sm text-muted-foreground">
            {value === "en"
              ? "English"
              : value === "ar"
                ? "Arabic"
                : value === "de"
                  ? "German"
                  : "Not set"}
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

export default DefaultLanguage;