import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({theme, setTheme}) => {

    // automatically detects the user OS theme 
    useEffect(()=> {
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme((prefersDarkMode ? 'dark' : 'light') || 'light');
    }, [])

    // adds dark class to all the elements used in the page 
    useEffect(()=> {
        if(theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        // sets the value of theme key in the local storage 
        localStorage.setItem('theme', theme);

    }, [theme])

  return (
    <>
      <button> 
        {/* btn toggle  */}
        {theme === 'dark' ? (
            <img onClick={()=>{setTheme('light')}} src={assets.sun_icon} alt="" className=' size-8.5 p-1.5 rounded-full border-gray-500 border' />
        ) : (
            <img onClick={()=>{setTheme('dark')}} src={assets.moon_icon} alt='' className=' size-8.5 p-1.5 rounded-full border-gray-500 border'/>
        )}
      </button>
    </>
  )
}

export default ThemeToggleBtn
