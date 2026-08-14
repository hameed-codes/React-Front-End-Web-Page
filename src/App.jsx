import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBySection from './components/TrustedBySection'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'

const App = () => {

  // if theme key is resent, it will fetech its value elese the theme will be set to light by default 
  const [theme, setTheme] = useState( localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')

  return (
    <div className='dark:bg-black relative'>

      <Toaster/>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero/>
      <TrustedBySection/>
      <Services/>
      <OurWork/>
      <Team/>
      <Contact/>
      <Footer theme={theme}/>
      

    </div>
  )
}

export default App
