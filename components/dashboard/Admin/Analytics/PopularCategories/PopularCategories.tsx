import React from 'react'
import Chart from './Chart';

const PopularCategories = () => {



    return (
        <div className=" w-full h-full ">
          <div className="flex items-center justify-between w-full mb-4">
                       <h2 className="text-lg font-semibold mb-4">Popular Categories Chart</h2>
        
          </div>
           <Chart  />
         </div>
  )
}

export default PopularCategories