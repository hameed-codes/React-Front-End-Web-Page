import React from 'react'
import Title from './Title'
import assets from '../assets/assets'

const Contact = () => {
  return (
    <div id='contact-us' className='flex flex-col pt-30 px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white gap-7 items-center'>

        <Title title={'Reach out to us'} desc={'From strategy to execution, we craft digital solutions that move your business forward.'} />

        <form action="" className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-3xl w-full'>
            {/* Name  */}
            <div>
                <p className='mb-2 text-sm font-md'>Your name</p>
                <div className='border rounded-lg border-gray-300 dark:border-gray-600 pl-3 flex items-center'>
                    <img src={assets.person_icon} alt="" className='pr-3' />
                    <input name='name' type="text" placeholder='Enter your name' className='outline-none text-sm p-3 w-full' required/>
                </div>
            </div>

            {/* email  */}
            <div>
                <p className='mb-2 text-sm font-md'>Email ID</p>
                <div className='border rounded-lg border-gray-300 dark:border-gray-600 pl-3 flex items-center'>
                    <img src={assets.email_icon} alt="" className='pr-3' />
                    <input name='email' type="email" placeholder='Enter your emal' className='outline-none text-sm p-3 w-full' required/>
                </div>
            </div>


            {/* message portion */}
            <div className='sm:col-span-2'>
                <p className='text-sm mb-2 font-md' >Message</p>
                <textarea name='message' rows={10} className='border border-gray-300 dark:border-gray-600 rounded-lg outline-none p-3 w-full' placeholder='Enter your message here' ></textarea>
            </div>

            {/* submission btn  */}
            <button className='rounded-3xl bg-primary  flex gap-2 py-3 px-8 cursor-pointer hover:scale-102 transition-all duration-300 text-sm w-max text-white' >Submit <img src={assets.arrow_icon} alt="" className='w-4' /></button>

        </form>
      
    </div>
  )
}

export default Contact
