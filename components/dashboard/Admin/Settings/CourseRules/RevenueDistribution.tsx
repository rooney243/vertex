"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  platformShare: number;
  onChange: (value: number) => void;
};

const RevenueDistribution = ({
  platformShare,
  onChange,
}: Props) => {
  const [editing, setEditing] = useState(false);

  return (
    <div className="space-y-5 p-6">
      <div className="flex items-center justify-between gap-6">
        <div>
          <h2 className="font-medium">Revenue Distribution</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Define how course revenue is divided.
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
            Platform:{" "}
            <span className="font-medium">
              {platformShare}%
            </span>
          </p>

          <p>
            Instructor:{" "}
            <span className="font-medium">
              {100 - platformShare}%
            </span>
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm">
              Platform Share (%)
            </label>

            <Input
              type="number"
              min={0}
              max={100}
              value={platformShare || 0}
              onChange={(e) => {
                const value = Number(e.target.value);

                if (value >= 0 && value <= 100) {
                  onChange(value);
                }
              }}
            />
          </div>

          <div className="text-sm text-muted-foreground">
            Instructor Share:{" "}
            <span className="font-medium text-foreground">
              {100 - platformShare}%
            </span>
          </div>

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

export default RevenueDistribution;