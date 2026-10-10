import React from 'react'
import Cardd from './Cardd'

interface ItemListPropsType{
  courses:{
    id:string
    price:string
    image:string
    title:string
    subTitle:string
    instructorName:string
    averageRating:number
    totalReviews:number
    totalHours:number
    totalLessons:number
  }[]
  platform:{
    defaultCurrency:string
  }|null
}
const ItemList = ({courses,platform}:ItemListPropsType) => {
  return (
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6  px-10">
  {courses.map((course, index) => (
    <Cardd key={index} course={course} platform={platform} />
  ))}
</div>

  )
}

export default ItemList