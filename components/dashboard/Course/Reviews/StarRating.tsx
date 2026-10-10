'use client'
import { Star } from 'lucide-react'
import React, { useState } from 'react'


 
export default  function StarRating({setRating}:{  setRating: React.Dispatch<React.SetStateAction<number>>;}) {


const [clickHover, setClickhover ]=useState(0)

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => setRating(star)}
          onMouseEnter={() => setClickhover(star)}
          className="transition"
        >
          <Star
            className={`h-6 w-6 ${
              star <= (clickHover )
                ? "fill-yellow-400 text-yellow-400"
                : "text-muted-foreground"
            }`}
          />
        </button>
      ))}

      {clickHover > 0 && (
        <span className="ml-2 text-sm text-muted-foreground">
          {clickHover}/5
        </span>
      )}
    </div>
  )
}

