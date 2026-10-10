"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { formatCurrency } from "@/lib/formatCurrency";

type Props = {
  id: string;
  allowFreeCourses: boolean;
  allowPaidCourses: boolean;
  minPrice: number;
  MaxPrice: number;
  platform:{
    defaultCurrency:string
  }|null
  onChange: (value: {
    allowFreeCourses?: boolean;
    allowPaidCourses?: boolean;
    minPrice?: number;
    MaxPrice?: number;
  }) => void;
};

const CoursePricing = ({
  allowFreeCourses,
  allowPaidCourses,
  minPrice,
  MaxPrice,
  platform,
  onChange,
}: Props) => {
  const [editing, setEditing] = useState(false);

  return (
    <div className="space-y-5 p-6">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h2 className="font-medium">Course Pricing</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Configure free and paid course pricing.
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
        <div className="space-y-1 text-sm">
          <p>
            Free courses:{" "}
            <span className="font-medium">
              {allowFreeCourses ? "Allowed" : "Not allowed"}
            </span>
          </p>

          <p>
            Paid courses:{" "}
            <span className="font-medium">
              {allowPaidCourses ? "Allowed" : "Not allowed"}
            </span>
          </p>

          {allowPaidCourses && (
            <p>
              Price range:{" "}
              <span className="font-medium">
                {formatCurrency(minPrice,platform?.defaultCurrency ?? "")} – {formatCurrency(MaxPrice,platform?.defaultCurrency ?? '')}
              </span>
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-sm">Allow free courses</span>

            <Switch
              checked={allowFreeCourses}
              onCheckedChange={(value) =>
                onChange({ allowFreeCourses: value })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Allow paid courses</span>

            <Switch
              checked={allowPaidCourses}
              onCheckedChange={(value) =>
                onChange({ allowPaidCourses: value })
              }
            />
          </div>

          {allowPaidCourses && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm">Minimum Price</label>

                <Input
                  type="number"
                  min={0}
                  value={minPrice ?? 0}
                  onChange={(e) =>
                    onChange({
                      minPrice: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm">Maximum Price</label>

                <Input
                  type="number"
                  min={0}
                  value={MaxPrice ?? 0}
                  onChange={(e) =>
                    onChange({
                      MaxPrice: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>
          )}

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

export default CoursePricing;