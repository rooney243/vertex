import React from 'react'
import HeroPage from './Hero/HeroPage'
import PopularSection from './PopularSection'
import Testimonials from './Testimonials'
import Header from '../Header/Header'

const Home = () => {
  return (
   <>
        <Header/>
        <HeroPage />
        <PopularSection />
        <Testimonials />
   </>
  )
}

export default Home