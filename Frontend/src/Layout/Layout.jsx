import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../componets/Header/Header'
function Layout() {
  return (
    <>
      <Header/>
      
        <Outlet/>
    
    </>
  )
}

export default Layout
