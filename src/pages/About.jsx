import React from 'react'
import { AboutPage } from '../components/about/AboutPage'
import Leading from '../components/about/Leading'
import Dreem from '../components/about/Dreem'
import Focus from '../components/about/Focus'
import Morden from '../components/about/Morden'
import Agents from '../components/about/Agents'
import Clients from '../components/about/Clients'
import Blogs from '../components/about/Blogs'

const About = () => {
  return (
   <>
   <AboutPage/>
   <Leading/>
   <Dreem/>
   <Focus/>
   <Morden/>
   <Agents/>
   <Clients/>
   <Blogs/>
   </>
  )
}

export default About