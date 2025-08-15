import React from 'react'
import Navbar from './Navbar'
import Footer from '../UI/Footer'
import { Outlet, useNavigation } from 'react-router-dom'
import ScreenLoader from '../UI/ScreenLoader'

const Layout = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-between font-lato bg-[#fff8e1] gap-10">
      {/* Navigation Bar */}
      <Navbar />

      {isLoading === true ? <ScreenLoader /> : <Outlet />}

      {/* Footer Section */}
      <Footer />
    </div>
  )
}

export default Layout
