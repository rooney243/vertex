import React from 'react'
import EnrollmentChart from './EnrollmentChart/EnrollmentChart'


interface chartsType{

monthCounts:{
    month:string
    students: number
  }[]
}

const Charts = ({monthCounts}:chartsType) => {
  return (
    <>
        <h2>Enrollment Chart:</h2>
        <EnrollmentChart data={monthCounts}/>
    </>
  )
}

export default Charts