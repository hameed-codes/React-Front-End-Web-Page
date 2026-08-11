import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeToggleBtn from './ThemeToggleBtn';

const Navbar = ({theme, setTheme}) => {

    // opeing and closing sidebar menu in mobile view 
    const [sideBarOpen, setSideBarpen] = useState(false);


  return (
    <div className='flex justify-between items-center py-4 px-4 sm:px-12 lg:px-24 xl:px-40 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70'>

        <img src={theme === "dark" ? assets.logo_dark : assets.logo} className='w-32 sm:w-40 cursor-pointer' alt="logo" />

        {/* important div: handles the menu/navbar in mobile view and desktop view, the 'max-sm' properties are all for the mobile view (side menu view) */}
        <div className={`text-gray-700 dark:text-white sm:text-sm ${!sideBarOpen ? "max-sm:w-0 overflow-hidden" : 'max-sm:w-60 max-sm:pl-10'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-ful max-sm:flex-col flex max-sm:pt-20 sm:items-center max-sm:bg-primary max-sm:text:white gap-5 transition-all max-sm:text-white`}>
            {/* cross icon only visible in mobile view to close side menu   */}
            <img src={assets.close_icon} className='w-5 absolute top-5 right-5 sm:hidden' alt="" onClick={()=> {setSideBarpen(false)}}/>


            <a onClick={()=> {setSideBarpen(false)}} href="#home" className='sm:hover:border-b'>Home</a>
            <a onClick={()=> {setSideBarpen(false)}} href="#services" className='sm:hover:border-b'>Services</a>
            <a onClick={()=> {setSideBarpen(false)}} href="#our-work" className='sm:hover:border-b'>Our Work</a>
            <a onClick={()=> {setSideBarpen(false)}} href="#contact-us" className='sm:hover:border-b'>Contact Us</a>
        </div>

        <div className='flex items-center gap-2 sm:gap-4'>
            {/* theme btn (imported) */}
            <ThemeToggleBtn theme={theme} setTheme={setTheme} />

            {/* the lines icons: only visible in mobile view */}
            <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} className="w-5 sm:hidden" alt="" onClick={()=> {setSideBarpen(true)}}/>
            
            {/* connect btn: not visible on small screens */}
            <a href="#contact-us" className='flex items-center gap-2 max-sm:hidden text-sm bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all'>Contact<img src={assets.arrow_icon} alt="" /></a>
        </div>
      
    </div>
  )
}

export default Navbar
