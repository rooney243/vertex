'use client'

import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'

interface QuestionDiscussionPropsType {
  data: {
    id: string;
    title: string;
    content: string;
    user: {
      name: string;
      image: string | null;
    };
    timeAgo: string;
    _count: {
      DiscussAnss: number;
    };
  }
}

const QuestionDiscussion = ({ data }: QuestionDiscussionPropsType) => {
  const router = useRouter()
  const { slug } = useParams()

  return (
    <div className="flex items-start gap-3 sm:gap-5 md:gap-6 py-4 sm:py-5 px-3 sm:px-4 hover:bg-muted/50 transition-colors border-b border-border last:border-0 min-w-0">

      {/* Stats Section: Answers */}
      <div className="flex flex-col gap-2 shrink-0 w-14 sm:w-17.5 items-end text-sm">

        <div className="border border-primary/50 bg-primary/10 text-primary rounded px-1.5 sm:px-2 py-1 flex flex-col items-center w-full">
          <span className="font-bold">
            {data?._count?.DiscussAnss}
          </span>

          <span className="text-[9px] sm:text-[10px] uppercase font-semibold">
            answers
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">

        <Button
          variant="link"
          className="h-auto min-w-0 max-w-full self-start whitespace-normal text-left px-0 py-1"
          onClick={() => {
            router.push(`${slug}/discussion/${data?.id}`)
          }}
        >
          <h3 className="text-sm sm:text-base md:text-[17px] font-semibold text-primary hover:text-primary/80 cursor-pointer leading-snug wrap-break-word">
            {data?.title}
          </h3>
        </Button>

        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 sm:line-clamp-1 wrap-break-word">
          {data?.content}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-1">
          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-medium hover:bg-primary/15 transition-colors cursor-pointer">
            react
          </span>

          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-medium hover:bg-primary/15 transition-colors cursor-pointer">
            prisma
          </span>
        </div>
      </div>

      {/* Meta Section: Author & Time */}
      <div className="hidden md:flex items-center gap-2 shrink-0 min-w-35 justify-end">

        <div className="flex flex-col items-end min-w-0">
          <span className="text-[12px] font-medium text-primary max-w-28 truncate">
            {data?.user?.name}
          </span>

          <span className="text-[11px] text-muted-foreground">
            {data?.timeAgo}
          </span>
        </div>

        <div className="h-8 w-8 shrink-0 rounded bg-primary/20 overflow-hidden">
          {data?.user?.image && (
            <Image
              src={data?.user?.image}
              width={100}
              height={100}
              alt="image-user"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

    </div>
  )
}

export default QuestionDiscussion