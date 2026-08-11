import React from 'react'
import assets from '../assets/assets'

const Footer = ({ theme }) => {
    return (
        <div className='px-4 sm:px-10 lg:px-20 xl:px-36 text-gray-700 dark:text-white mt-30 bg-white dark:bg-gray-900 py-5'>
            {/* footer top */}
            <div className='flex items-center justify-between gap-10 max-lg:flex-col w-full mb-10'>
                <div className='w-full'>
                    <img src={theme === 'dark' ? assets.logo_dark : assets.logo} alt="" className='' />
                    <p className='text-xs mt-6 pb-3 sm:w-md opacity-70'>From strategy to execution, we craft digital solutions that move your business forward.</p>

                    <div className='flex items-center gap-5 text-xs mt-3 mb-3'>
                        <a className='hover:text-primary' href="#home">Home</a>
                        <a className='hover:text-primary' href="#services">Services</a>
                        <a className='hover:text-primary' href="#our-work">Our work</a>
                        <a className='hover:text-primary' href="#">Testimonial</a>
                    </div>
                </div>

                <div className='w-full'>
                    <h3>Subscrbe to our newsletter</h3>
                    <p className='text-xs opacity-70 mt-6 pb-3'>The latest news, articles, and resources, sent to your inbox weekly.</p>
                    <div className='flex items-center gap-2'>
                        <input type="email" name="email" id="" placeholder='Email' className='outline-none border border-gray-300 dark:border-gray-600 rounded-lg p-3 w-full text-sm' />
                        <button className='bg-primary text-white p-3 rounded-lg text-sm' >Subscribe</button>
                    </div>
                </div>
            </div>

            <hr className='border-gray-300 dark:border-gray-600' />

            {/* footer bottom */}

            <div className='flex justify-between max-lg:flex-col gap-5 mt-3'>
                <p className='text-sm opacity-60'>Copyright 2026 @ agency.ai - All Right Reserved</p>
                <div className='flex justify-between gap-5 w-3xs'>
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.instagram_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>

        </div>
    )
}

export default Footer