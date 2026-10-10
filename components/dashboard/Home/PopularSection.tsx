import Image from 'next/image'
import Link from 'next/link'
import { getPopularCourses } from '@/actions/home/get-popular-courses'
import { getPlatform } from '@/actions/admin/settings/platform/get-platform'
import { formatCurrency } from '@/lib/formatCurrency'


type platform={ 
    name: string; 
    id: string; 
    description: string | null; 
    logoURL: string;
     timezone: string | null;
      defaultCurrency: string; 
      defaultLanguage: string; 
      contactEmail: string; } | null

const PopularSection = async () => {
  const courses = await getPopularCourses()




  const platform: platform = await getPlatform()

  return (
    <section className="py-16" id="popular">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-foreground">
              Popular Courses
            </h2>

            <p className="mt-3 text-muted-foreground">
              Explore the most enrolled courses right now. Students love them for their content and instructors.
            </p>
          </div>

          <Link
            href="/courses"
            className="text-sm font-semibold text-primary hover:text-primary/80"
          >
            See all courses
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-dashed border-border p-10 text-center text-muted-foreground">
              No popular courses available yet.
            </div>
          ) : (
            courses.map((course) => (
              <Link
                key={course.id}
                href={`/course/${course.id}`}
                className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-52 w-full">
                  {course.image ? (
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-muted text-muted-foreground">
                      No image
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {course.subtitle}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                    <span>
                      {course.instructor?.user?.name || 'Unknown instructor'}
                    </span>

                    <span className="font-semibold text-card-foreground">
                      {course.price
                        ? `${formatCurrency(course.price, platform?.defaultCurrency ?? '' )}`
                        : 'Free'}
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default PopularSection