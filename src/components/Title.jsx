import React from 'react'

// often used title across the page 
const Title = ({title, desc}) => {
  return (
    <div className='flex flex-col gap-7 items-center mb-15'>
      <h2 className='font-medium text-center text-3xl sm:text-5xl' >{title}</h2>
      <p className='max-w-lg text-center text-gray-500 dark:text-white/75' >{desc}</p>
    </div>
  )
}

export default Title
