"use client";

import { useState } from "react";
import Image from "next/image";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  onChange: (value: File) => void;
};

const PlatformLogo = ({ value, onChange }: Props) => {

  
  const [editing, setEditing] = useState(false);
  const [preview, setPreview] = useState(value);
  const handleFileChange = (file: File | undefined) => {
    if (!file) return;

    
    const url = URL.createObjectURL(file);
    setPreview(url);

    // مؤقتاً نمرر الـpreview
    // لاحقاً منربطها مع upload action
    onChange(file);
  };

  return (
    <div className="flex items-center justify-between gap-8 border-b py-6">
      <div className="flex-1 space-y-3">
        <p className="text-sm font-medium">Platform Logo</p>

        {editing ? (
          <div className="space-y-4">
            <div className="relative h-16 w-40 overflow-hidden rounded-md border bg-muted">
              {preview ? (
                <Image
                  src={preview}
                  alt="Platform logo"
                  fill
                  className="object-contain p-2"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No logo
                </div>
              )}
            </div>

            <Input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
              className="max-w-2xl"
            />
          </div>
        ) : (
          <div className="relative h-16 w-40 overflow-hidden rounded-md border bg-muted">
            {preview ? (
              <Image
                src={preview}
                alt="Platform logo"
                fill
                // width={100}
                // height={100}
                className="object-contain p-2"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                No logo
              </div>
            )}
          </div>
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

export default PlatformLogo;