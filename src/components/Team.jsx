import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'

const Team = () => {

    return (
        <div className='flex flex-col px-4 sm:px-12 lg:px-24 xl:px-40 gap-5 text-gray-700 dark:text-white pt-30'>

            <Title title={'Meet the team'} desc={'A passionate team of digital experts dedicated to your brands success.'} />

            <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
                {
                    // data imported from assest.jsx 
                    teamData.map((member, index) => (
                        <div key={index} className='flex max-sm:flex-col items-center border border-gray-100 shadow-xl dark:border-gray-700 bg-white rounded-xl dark:bg-gray-900 shadow-gray-100 dark:shadow-white/5 hover:scale-103 transition-all duration-400 p-4'>
                            <img src={member.image} alt="" className='rounded-full size-12 sm:mr-3 mb-2' />
                            <div className='flex-1'>
                                <h3 className='font-bold text-sm'>{member.name}</h3>
                                <p className='text-xs opacity-60'>{member.title}</p>
                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
    )
}

export default Team
