import React from 'react'
import SelectDate from './SelectDate' 
import Chart from './GrowthChart/Chart'

const RevenueGrowth = () => {
  return (
         
       <div className=" w-full h-full ">
          <div className="flex items-center justify-between w-full mb-4">
                       <h2 className="text-lg font-semibold mb-4">Revenue Growth Chart</h2>
                                  <SelectDate />

          </div>
           <Chart />
         </div>
)
}

export default RevenueGrowth
