"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

const PlatformDescription = ({ value, onChange }: Props) => {
  const [editing, setEditing] = useState(false);

  return (
    <div className="flex items-center justify-between gap-8 border-b py-6">
      <div className="flex-1 space-y-2">
        <p className="text-sm font-medium">Platform Description</p>

        {editing ? (
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="max-w-2xl"
          />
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

export default PlatformDescription;