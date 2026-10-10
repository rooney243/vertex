import React from 'react'
import {
  Code2,
  Dot,
  LockKeyhole,
  PlayCircle,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../ui/accordion'
import Link from 'next/link'


interface courseContentsType{
  sections:{
    id:string
    title:string,
    lessons:{
      title:string
      id:string
      type:'project' | 'lesson'
      accessAble:boolean
      duration:string
    }[]
  }[],
  contentStats:{
    sectionsCount:number
    lessonsCount:number
    totalDuration:number
  }
}
const CourseContent = ({ sections, contentStats }:courseContentsType) => {
  return (
    <>
      <div className="pt-7">

        <div className="flex pb-2 text-muted-foreground">
          <span>{contentStats?.sectionsCount} sections</span>
          <Dot />
          <span>{contentStats?.lessonsCount} lectures</span>
          <Dot />
          <span>{contentStats?.totalDuration} total length</span>
        </div>

        <Accordion
          type="single"
          collapsible
          className="rounded-xl border border-border bg-card shadow-sm overflow-hidden"
          defaultValue="0"
        >
          {sections?.map((item, index) => (
            <AccordionItem
              key={index}
              value={index.toString()}
              className="border-b border-border px-4 last:border-b-0 transition-colors"
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3">

                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-muted-foreground text-[10px] font-bold">
                    {index + 1}
                  </span>

                  <span className="text-sm font-semibold text-card-foreground">
                    {item.title}
                  </span>

                </div>
              </AccordionTrigger>

              <AccordionContent className="pb-4 pt-2 border-t border-border">
                <div className="flex flex-col gap-1">

                  {item?.lessons && item?.lessons?.length > 0 ? (
                    item?.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lessonIndex}
                        className="group flex items-center justify-between p-3 rounded-lg hover:cursor-pointer transition-all ml-4 mr-2"
                      >

                        <div className="flex items-center gap-3">

                          <div className="text-muted-foreground group-hover:text-primary transition-colors">
                            {lesson?.type === 'lesson' ? (
                              <PlayCircle size={18} />
                            ) : (
                              <Code2 size={18} />
                            )}
                          </div>

                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-card-foreground">
                              {lesson.accessAble ? (
                                <Link
                                  href={
                                    lesson.type === 'lesson'
                                      ? `/watch/section/${item?.id}/lesson/${lesson?.id}`
                                      : `/assignment/${lesson?.id}`
                                  }
                                  className="no-underline!"
                                >
                                  {lesson.title}
                                </Link>
                              ) : (
                                `  ${lesson.title}`
                              )}
                            </span>

                            {lesson?.type === 'lesson' && (
                              <span className="text-[11px] text-muted-foreground">
                                {lesson.duration}
                              </span>
                            )}
                          </div>

                        </div>

                        {!lesson.accessAble && (
                          <span className="ml-auto p-1.5 rounded-lg text-muted-foreground group-hover:text-foreground transition">
                            <LockKeyhole
                              size={12}
                              strokeWidth={2.5}
                            />
                          </span>
                        )}

                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground pl-12 py-2 italic">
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
  )
}

export default CourseContent