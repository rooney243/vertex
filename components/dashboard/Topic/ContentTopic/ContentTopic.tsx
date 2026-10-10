import Image from 'next/image';
import Link from 'next/link';
import React from 'react'


interface ContentTopicPropsType{
  data:{
    image:string
    id:string
    title:string
    instructor_id:string
    subtitle:string
    instructor:{user:{
      name:string
    }}
  }[]
}
const ContentTopic = ({data}:ContentTopicPropsType) => {

    return (
<div className="basis-3/4 divide-y divide-gray-200 border-y border-gray-200">  {data?.map((i, index) => (
    <div
      key={index}
      className="flex gap-10 border-b border-gray-200 py-4 last:border-b-0"
    >
      <div>
        <Image
          src={i?.image}
          width={275}
          height={100}
          alt=""
        />
      </div>

      <div className="flex flex-col justify-evenly">
        <h2 className="text-2xl">
          <Link href={`/course/${i?.id}`}>
            {i?.title}
          </Link>
        </h2>

        <span className="text-sm text-gray-500">
          <Link href={`/${i?.instructor_id}`}>
            {i?.instructor?.user?.name}
          </Link>
        </span>

        <p>{i?.subtitle}</p>
      </div>
    </div>
  ))}
</div>
    )
}

export default ContentTopic