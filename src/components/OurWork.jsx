import React from 'react'
import Title from './Title'
import assets from '../assets/assets'

const OurWork = () => {

    // work data stored in an array of objects later used
    const workData = [
        {
            title: 'Mobile App Marketing',
            descrription: 'We turn bold ideas into powerful digital solutions that connect, engage ...',
            image: assets.work_mobile_app
        },
        {
            title: 'Dashboard management',
            descrription: 'We help you execute your plan and deliver results.',
            image: assets.work_dashboard_management
        },
        {
            title: 'Fitness app promotion',
            descrription: 'We help you create a marketing strategy that drives results.',
            image: assets.work_fitness_app
        }
    ]

  return (
    <div id='our-work' className='flex flex-col text-gray-700 dark:text-white pt-30 px-4 gap-7 sm:px-12 lg:px-24 xl:px-40'>

        <Title title={'Our latest work'} desc={'From strategy to execution, we craft digital solutions that move your business forward.'} />

        {/* grid display of 'our work' section */}
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-7 p-1'>
            {   
                // uses the data from the array 
                workData.map((work, index)=>(
                    <div className='hover:scale-105 transition-all duration-500'>
                        <img src={work.image} alt="" className='rounded' />
                        <h3 className='font-bold mt-3 mb-2 text-lg'>{work.title}</h3>
                        <p className='text-sm opacity-60 w-5/6'>{work.descrription}</p>
                    </div>
                ))
            }
        </div>

    </div>
  )
}

export default OurWork
