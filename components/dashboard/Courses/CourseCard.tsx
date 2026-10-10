import { Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type Course = {
  id: string
  title: string
  subtitle: string
  price: number | null
  image: string | null
  averageRating: number
  enrollmentCount: number
  tags: {
    id: string
    title: string
  }[]
  instructor: {
    id: string
    name: string
    image: string | null
  }
}

type CourseCardProps = {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group overflow-hidden">
      {/* Image */}
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={course.image || "/placeholder-course.jpg"}
          fill
          alt={course.title}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {course.tags.slice(0, 3).map((tag) => (
              <Badge key={tag.id} variant="outline">
                {tag.title}
              </Badge>
            ))}
          </div>

          <span className="shrink-0 font-semibold">
            {course.price === 0 ? "Free" : `$${course.price}`}
          </span>
        </div>

        <CardTitle className="line-clamp-2">
          {course.title}
        </CardTitle>

        <CardDescription className="line-clamp-2">
          {course.subtitle}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1">
            <Star className="size-4 fill-current" />
            <span className="font-medium">
              {course?.averageRating}
            </span>
          </div>

          <span className="text-muted-foreground">
            {course.enrollmentCount} students
          </span>
        </div>

        <div className="text-sm text-muted-foreground">
          By {course.instructor.name}
        </div>
      </CardContent>

      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/course/${course.id}`}>
            Open Course
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}