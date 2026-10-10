import React from 'react'
const TotalCard = ({ number,title ,icon}: { number: number,title: string,icon:  React.ReactNode }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
      <div className="flex gap-2 items-center justify-between">
        <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
          {icon}
        </div>
        <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">
          {title}
        </span>
      </div>
      <div className="mt-4 mx-auto">
        <span className="text-2xl font-bold text-gray-900">{number||0}</span>
      </div>
    </div>
  )
}

export default TotalCard