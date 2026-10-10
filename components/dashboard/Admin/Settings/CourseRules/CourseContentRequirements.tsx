"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

type Props = {
  id?:string
  description?: boolean;
  image?: boolean;
  category?: boolean;
  tag?: boolean;
  section?: boolean;
  lesson?: boolean;
  project?: boolean;
  quiz?: boolean;
  onChange: (value: {
    description?: boolean;
    image?: boolean;
    category?: boolean;
    tag?: boolean;
    section?: boolean;
    lesson?: boolean;
    project?: boolean;
    quiz?: boolean;
  }) => void;
};


const requirements = [
  {
    key: "description",
    label: "Description",
  },
  {
    key: "image",
    label: "Thumbnail",
  },
  {
    key: "category",
    label: "Category",
  },
  {
    key: "tag",
    label: "Tags",
  },
  {
    key: "section",
    label: "Section",
  },
  {
    key: "lesson",
    label: "Lesson",
  },
  {
    key: "project",
    label: "Project",
  },
  {
    key: "quiz",
    label: "Quiz",
  },
] as const;

const CourseContentRequirements = ({
  description,
  image,
  category,
  tag,
  section,
  lesson,
  project,
  quiz,
  onChange,
}: Props) => {
  const [editing, setEditing] = useState(false);

  const values = {
    description,
    image,
    category,
    tag,
    section,
    lesson,
    project,
    quiz,
  };

  const enabledRequirements = requirements
    .filter(({ key }) => values[key])
    .map(({ label }) => label);

  return (
    <div className="space-y-5 p-6">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h2 className="font-medium">
            Course Content Requirements
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Choose what must be completed before requesting publication.
          </p>
        </div>

        {!editing && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing(true)}
          >
            Edit
          </Button>
        )}
      </div>

      {!editing ? (
        <div className="flex flex-wrap gap-2">
          {enabledRequirements.length > 0 ? (
            enabledRequirements.map((item) => (
              <span
                key={item}
                className="rounded-md bg-muted px-3 py-1 text-sm"
              >
                {item}
              </span>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No content requirements configured.
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {requirements.map(({ key, label }) => (
            <div
              key={key}
              className="flex items-center justify-between"
            >
              <span className="text-sm">{label}</span>

              <Switch
                checked={values[key]}
                onCheckedChange={(value) =>
                  onChange({ [key]: value })
                }
              />
            </div>
          ))}

          <div className="flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditing(false)}
            >
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseContentRequirements;