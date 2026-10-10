'use client'
import { formatCurrency } from '@/lib/formatCurrency'
import Image from 'next/image'
import React from 'react'


interface courseArchivedPropsType{
  data:{
    image:string
    title:string
    subtitle:string
    description:string
    price:string
  }
  platform:{
    defaultCurrency:string
  } | null
}
const CourseArchived = ({data,platform}:courseArchivedPropsType) => {
  
  
  
  
  return (

    
    
<div className="space-y-4">

    {/* Image / Video Preview */}
    {data?.image && (
      <div className="rounded-lg overflow-hidden border">
        <Image
          src={data.image}
          alt={data.title}
          width={800}
          height={400}
          className="w-full h-40 object-cover"
        />
      </div>
    )}

    {/* Subtitle */}
    {data?.subtitle && (
      <p className="text-sm text-muted-foreground">
        {data.subtitle}
      </p>
    )}

    {/* Description */}
   <div className="space-y-1">
  <h3 className="text-sm font-medium">Description</h3>

  <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 p-2 rounded-md border max-h-32 overflow-y-auto">
    {data.description || "No description provided."}
  </p>
</div>

    {/* Price */}
    <div className="flex items-center justify-between bg-muted/40 p-2 rounded-lg border">
      <span className="text-sm font-medium">Price</span>
      <span className="text-sm font-semibold">
        {formatCurrency(Number(data.price), platform?.defaultCurrency ?? '')}
      </span>
    </div>
</div>
    
  )
}

export default CourseArchived