import React from 'react'
import assets from '../assets/assets'

const NavBar = ({theme, setTheme}) => {
  return (
    <div className='flex justify-between items-center py-4 px-4 sm:px-12 lg:px-24 xl:px-40 sticky top-0 z-20 bacdrop-blur-xl font-medium bg-white/50 dark:bg-grey-900/70'>

        <img src={theme === "dark" ? assets.logo_dark : assets.logo} className='w-32 sm:w-40' alt="logo" />
      
    </div>
  )
}

export default NavBar
