import React from 'react'
import { company_logos } from '../assets/assets'

// simple section below the hero section 
const TrustedBySection = () => {
  return (
    <div className='text-gray-700 dark:text-white/80 flex flex-col items-center sm:px-12 lg:px-24 xl:px-48 gap-5' >

      <h3 className='font-semibold' >Trusted by Leading Companies</h3>

      <div className='flex items-center justify-center flex-wrap m-4 gap-10'>
        {company_logos.map((logo, index)=> {
            return <img key={index} src={logo} alt="" className='max-h-5 sm:max-h-6 ' />
        })}
      </div>

    </div>
  )
}

export default TrustedBySection
