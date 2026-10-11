import Image from "next/image";
import CourseHeaderPrice from "./CourseHeaderPrice";
import { getPlatform } from "@/actions/admin/settings/platform/get-platform";

interface courseheaderPropsType {
  course: {
    title: string;
    price: number;
    image: string;
    instructor: {
      name: string;
      image?: string;
    };
  };
}

const CourseHeader = async ({ course }: courseheaderPropsType) => {
  const platform = await getPlatform();

  return (
   <div className="flex flex-col gap-6 bg-sidebar px-4 py-6 text-sidebar-foreground sm:px-6 sm:py-8 lg:flex-row lg:items-center lg:gap-10 lg:px-10 lg:py-16">

  {/* صورة الكورس: فوق على الموبايل، يمين على الشاشات الكبيرة */}
  {course.image && (
    <div className="relative mx-auto aspect-16/9 w-full max-w-sm overflow-hidden rounded-lg lg:order-2 lg:mx-0 lg:w-1/3 lg:max-w-none">
      <Image
        src={course.image}
        fill
        sizes="(max-width: 1023px) 100vw, 33vw"
        alt={course.title}
        className="object-cover"
      />
    </div>
  )}

  {/* معلومات الكورس */}
  <div className="flex min-w-0 flex-col gap-6 lg:order-1 lg:w-2/3">
    <h1 className="wrap-break-word text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
      {course.title}
    </h1>

    <p className="text-base leading-relaxed text-sidebar-foreground/70 sm:text-lg">
      Become a Full-Stack Web Developer with just ONE course. HTML, CSS,
      Javascript, Node, React, PostgreSQL, Web3 and DApps
    </p>

    <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-sidebar-foreground/60">
      <div>
        <span className="font-medium text-sidebar-foreground">Created by:</span>{" "}
        {course.instructor.name}
      </div>

      <div>
        <span className="font-medium text-sidebar-foreground">Last updated:</span>{" "}
        Last Updated
      </div>

      <div>
        <span className="font-medium text-sidebar-foreground">Reviews:</span>{" "}
        Reviews number
      </div>

      <div>
        <span className="font-medium text-sidebar-foreground">Enrollments:</span>{" "}
        Enrollment number
      </div>
    </div>

    <CourseHeaderPrice platform={platform} price={course.price} />
  </div>
</div>
  );
};

export default CourseHeader;