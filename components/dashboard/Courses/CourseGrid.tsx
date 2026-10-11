import CourseCard from "./CourseCard";

interface courseGridPropsType {
  courses: {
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
  }[];
}

export default function CourseGrid({ courses }: courseGridPropsType) {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}