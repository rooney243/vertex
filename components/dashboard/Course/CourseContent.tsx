import React from "react";
import {
  Code2,
  Dot,
  LockKeyhole,
  PlayCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import Link from "next/link";

interface courseContentsType {
  sections: {
    id: string;
    title: string;
    lessons: {
      title: string;
      id: string;
      type: "project" | "lesson";
      accessAble: boolean;
      duration: string;
    }[];
  }[];
  contentStats: {
    sectionsCount: number;
    lessonsCount: number;
    totalDuration: number;
  };
}

const CourseContent = ({
  sections,
  contentStats,
}: courseContentsType) => {
  return (
    <>
      <div className="pt-7">
        {/* Content statistics */}
        <div className="flex flex-wrap items-center gap-x-1 pb-2 text-xs text-muted-foreground sm:flex-nowrap sm:text-sm">
          <span>{contentStats?.sectionsCount} sections</span>
          <Dot className="size-4 shrink-0" />
          <span>{contentStats?.lessonsCount} lectures</span>
          <Dot className="size-4 shrink-0" />
          <span>{contentStats?.totalDuration} total length</span>
        </div>

        <Accordion
          type="single"
          collapsible
          className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          defaultValue="0"
        >
          {sections?.map((item, index) => (
            <AccordionItem
              key={index}
              value={index.toString()}
              className="border-b border-border px-3 transition-colors last:border-b-0 sm:px-4"
            >
              <AccordionTrigger className="gap-2 py-4 hover:no-underline sm:gap-3">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">
                    {index + 1}
                  </span>

                  <span className="min-w-0 wrap-break-word text-left text-sm font-semibold text-card-foreground">
                    {item.title}
                  </span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="border-t border-border pb-4 pt-2">
                <div className="flex flex-col gap-1">
                  {item?.lessons && item.lessons.length > 0 ? (
                    item.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lessonIndex}
                        className="group ml-1 mr-0 flex min-w-0 items-start justify-between gap-2 rounded-lg p-3 transition-all hover:cursor-pointer sm:ml-4 sm:mr-2"
                      >
                        <div className="flex min-w-0 flex-1 items-start gap-2 sm:gap-3">
                          <div className="mt-0.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary">
                            {lesson?.type === "lesson" ? (
                              <PlayCircle size={18} />
                            ) : (
                              <Code2 size={18} />
                            )}
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col">
                            <span className="wrap-break-word text-sm font-medium text-card-foreground">
                              {lesson.accessAble ? (
                                <Link
                                  href={
                                    lesson.type === "lesson"
                                      ? `/watch/section/${item?.id}/lesson/${lesson?.id}`
                                      : `/assignment/${lesson?.id}`
                                  }
                                  className="no-underline!"
                                >
                                  {lesson.title}
                                </Link>
                              ) : (
                                lesson.title
                              )}
                            </span>

                            {lesson?.type === "lesson" && (
                              <span className="text-[11px] text-muted-foreground">
                                {lesson.duration}
                              </span>
                            )}
                          </div>
                        </div>

                        {!lesson.accessAble && (
                          <span className="ml-auto shrink-0 rounded-lg p-1.5 text-muted-foreground transition group-hover:text-foreground">
                            <LockKeyhole
                              size={12}
                              strokeWidth={2.5}
                            />
                          </span>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="py-2 pl-10 text-xs italic text-muted-foreground sm:pl-12">
                      No lessons published in this section yet.
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
};

export default CourseContent;