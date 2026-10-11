import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Course = {
  id: string;
  title: string;
  subtitle: string;
  price: number | null;
  image: string | null;
  averageRating: number;
  enrollmentCount: number;
  tags: {
    id: string;
    title: string;
  }[];
  instructor: {
    id: string;
    name: string;
    image: string | null;
  };
};

type CourseCardProps = {
  course: Course;
};

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group flex min-w-0 flex-col overflow-hidden">
      {/* Image */}
      <div className="relative aspect-4/3 w-full overflow-hidden">
        <Image
          src={course.image || "/placeholder-course.jpg"}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
          alt={course.title}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <CardHeader className="min-w-0 space-y-3 p-4 sm:p-5">
        <div className="flex min-w-0 items-start justify-between gap-2">
          <div className="flex min-w-0 flex-wrap gap-1.5">
            {course.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag.id}
                variant="outline"
                className="max-w-full truncate"
              >
                {tag.title}
              </Badge>
            ))}
          </div>

          <span className="shrink-0 whitespace-nowrap text-sm font-semibold">
            {course.price === null || course.price === 0
              ? "Free"
              : `$${course.price}`}
          </span>
        </div>

        <CardTitle className="line-clamp-2 wrap-break-word text-base sm:text-lg">
          {course.title}
        </CardTitle>

        <CardDescription className="line-clamp-2 wrap-break-word text-sm">
          {course.subtitle}
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 flex-1 space-y-4 px-4 pb-4 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <div className="flex items-center gap-1">
            <Star className="size-4 shrink-0 fill-current" />
            <span className="font-medium">{course.averageRating}</span>
          </div>

          <span className="text-muted-foreground">
            {course.enrollmentCount} students
          </span>
        </div>

        <p className="wrap-break-word text-sm text-muted-foreground">
          By {course.instructor.name}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 sm:px-5 sm:pb-5">
        <Button asChild className="w-full">
          <Link href={`/course/${course.id}`}>Open Course</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}