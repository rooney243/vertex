import React from 'react'
import Hero from './Hero'

type HeroData = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
} ;

type Props = {
  initialData: HeroData;
};


const HomePage = ({initialData}:Props) => {
  return (

<Hero initialData={initialData}/>
)
}

export default HomePage