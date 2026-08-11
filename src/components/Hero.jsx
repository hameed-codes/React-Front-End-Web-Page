import React from 'react'
import assets from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex items-center flex-col py-15 text-gray-700 dark:text-white gap-6 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden px-2'>

      {/* small trusted by section at the top of hero section  */}
      <div className='flex items-center rounded-full border border-gray-300 p-1.5 gap-2 pr-4'>
        <img src={assets.group_profile} className='w-20' alt="" />
        <p className='text-xs font-medium'>Trusted by 10k+ people</p>
      </div>

      {/* hero section main txt  */}
      <h1 className='text-4xl sm:text-5xl md:text-7xl xl:tex-[84px] xl:leading-[95px] max-w-5xl font-medium'>Turning imagination into <span className='bg-gradient-to-r from-[#5044E5] to-[#4d8cea] bg-clip-text text-transparent'>digital</span> impact.</h1>

      <p className='text-sm font-medium text-gray-500 dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3' >Creating meaningful connections and turning big ideas into interactive digital experiences.</p>

      {/* hero image section  */}
      <div className='relative'>
        {/* main image section  */}
        <img src={assets.hero_img} alt="" className='w-full max-w-6xl' />

        {/* bg image: only visible in the light mode */}
        <img src={assets.bgImage1} alt="" className='absolute -top-40 -right-40 -z-1 sm:-top-100 sm:-right-70 dark:hidden' />
      </div>

    </div>
  )
}

export default Hero
