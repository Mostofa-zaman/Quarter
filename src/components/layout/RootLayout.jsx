import React from 'react'
import Menu from '../home/Menu'
import { Outlet } from 'react-router'
import Footerr from '../home/Footerr'
import Header from '../home/Header'
import Footertwo from '../home/Footertwo'

const RootLayout = () => {
  return (
    <>
    <Header/>
    <Menu/>
    <Outlet/>
    <Footerr/>
    <Footertwo/>
    </>
  )
}

export default RootLayout