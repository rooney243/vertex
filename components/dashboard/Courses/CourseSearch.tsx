import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function CourseSearch() {
  return (
    <div className="rounded-xl bg-muted/40 px-6 py-10">
      <div className="max-w-2xl space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Explore Courses
          </h1>

          <p className="text-muted-foreground">
            Discover courses and find the right one for your goals.
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search courses..."
            className="h-11 pl-9 bg-background"
          />
        </div>
      </div>
    </div>
  )
}