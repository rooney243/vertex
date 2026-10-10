import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-6xl font-bold">404</h1>

      <h2 className="text-2xl font-semibold">
        Page not found
      </h2>

      <p className="text-muted-foreground">
        The page you're looking for doesn't exist.
      </p>

      <Button asChild>
        <Link href="/">
          Go home
        </Link>
      </Button>
    </div>
  );
}