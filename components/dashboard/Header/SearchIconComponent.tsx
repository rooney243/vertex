"use client";

import { useState } from "react";
import { SearchIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const SearchInputInterface = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch() {
    if (!query.trim()) {
      toast.error("Please enter a search query");
      return;
    }

    setOpen(false);
    router.push(
      `/courses/search?query=${encodeURIComponent(query.trim())}`
    );
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open search"
        onClick={() => setOpen(true)}
      >
        <SearchIcon className="h-4 w-4" />
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 h-dvh w-screen bg-background p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Search courses</h2>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Close search"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <InputGroup className="flex-1">
              <InputGroupInput
                name="query"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
            </InputGroup>

            <Button type="button" onClick={handleSearch}>
              Search
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchInputInterface;