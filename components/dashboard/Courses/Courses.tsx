import CourseSearch from "./CourseSearch";
import CategoryTabs from "./CategoryTabs";
import CourseSort from "./CourseSort";
import CourseGrid from "./CourseGrid";
import CoursePagination from "./CoursePagination";

interface coursesPropsType {
  courses: {
    totalCourses: number;
    page: number;
    totalPages: number;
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
  };
  categories: {
    id: string;
    title: string;
  }[];
  filters: {
    subCategories: {
      id: string;
      title: string;
    }[];
    tags: {
      id: string;
      title: string;
    }[];
    hasFreeCourses: boolean;
    hasPaidCourses: boolean;
  };
}

export default function Courses({
  courses,
  categories,
  filters,
}: coursesPropsType) {
  return (
    <main className="flex min-h-screen flex-col gap-6 py-4 sm:gap-8 sm:py-6">
      <CourseSearch />

      <section className="min-w-0 px-3 sm:px-5 lg:px-6">
        <div className="flex min-w-0 flex-col gap-6">
          <CategoryTabs tabs={categories} filters={filters} />

          <div className="min-w-0 space-y-6">
            <CourseSort totalCourses={courses.totalCourses} />

            <CourseGrid courses={courses.courses} />

            <CoursePagination
              page={courses.page}
              totalPages={courses.totalPages}
            />
          </div>
        </div>
      </section>
    </main>
  );
}