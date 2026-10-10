"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

type Props = {
  value: boolean;
  onChange: (value: boolean) => void;
};

const CourseApproval = ({ value, onChange }: Props) => {
  const [editing, setEditing] = useState(false);

  return (
    <div className="flex items-center justify-between gap-6 p-6">
      <div>
        <h2 className="font-medium">Course Approval</h2>

        <p className="mt-1 text-sm text-muted-foreground">
          {value
            ? "Courses require admin approval before publishing."
            : "Instructors can publish courses without admin approval."}
        </p>
      </div>

      {editing ? (
        <div className="flex items-center gap-3">
          <Switch
            checked={value}
            onCheckedChange={onChange}
          />

          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing(false)}
          >
            Done
          </Button>
        </div>
      ) : (
        <Button
          variant="outline"
          size="sm"
          onClick={() => setEditing(true)}
        >
          Edit
        </Button>
      )}
    </div>
  );
};

export default CourseApproval;