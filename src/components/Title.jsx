import React from 'react'

const Title = ({title, desc}) => {
  return (
    <div className='flex flex-col gap-7 items-center mb-20'>
      <h2 className='font-medium text-center text-3xl sm:text-5xl' >{title}</h2>
      <p className='max-w-lg text-center text-gray-500 dark:text-white/75' >{desc}</p>
    </div>
  )
}

export default Title
