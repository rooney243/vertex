import React from 'react'
import Welcome from './Welcome/Welcome'
import Stats from './Stats/Stats'
import ContinueLearning from './ContinueLearning/ContinueLearning'
import LearningChart from './LearningChart/LearningChart'

const Overview = ({period}:{period:"week" | "month" | "year"}) => {
  return (
    <div className="space-y-6 p-6">
      <Welcome />

      <Stats />

      <ContinueLearning />

      <LearningChart period={period}/>
    </div>
  )
}

export default Overview