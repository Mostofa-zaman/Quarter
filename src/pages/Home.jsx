import React from 'react'
import Menu from '../components/home/Menu'
import Header from '../components/home/Header'
import Banner from '../components/home/Banner'
import HomeLeading from '../components/home/HomeLeading'
import Number from '../components/home/Number'
import HomeFocus from '../components/home/HomeFocus'
import HomeClient from '../components/home/HomeClient'
import Seels from '../components/home/Seels'
import HomeFeatures from '../components/home/HomeFeatures'
import Video from '../components/home/Video'
import HomePlan from '../components/home/HomePlan'
import HomeListing from '../components/home/HomeListing'
import HomeNews from '../components/home/HomeNews'
import Footerr from '../components/home/Footerr'


const Home = () => {
  return (
   <>
    
     <Banner/>
     <HomeLeading/>
     <Number/>
     <Seels/>
     <HomeFocus/>
     <HomeFeatures/>
     <HomePlan/>
     <Video/>
     <HomeListing/>
     <HomeClient/>
     <HomeNews/>
    
   </>
  )
}

export default Home