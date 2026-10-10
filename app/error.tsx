
"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl font-bold">Something went wrong</h1>

      <p className="text-muted-foreground">
        An unexpected error occurred. Please try again.
      </p>

      <Button onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}