import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'

const Services = () => {

    const servicesData = [
        {
            title: 'Advertising',
            description: 'We tur bold ideas to powerful digital solutions that connect, engage...',
            icon: assets.ads_icon
        },
        {
            title: 'Content Marketing',
            description: 'We help you execute your plan and deliver results',
            icon: assets.marketing_icon
        },
        {
            title: 'Content Writing',
            description: 'We hep you create a marketing strategy that drives results.',
            icon: assets.content_icon
        },
        {
            title: 'Social Media',
            description: 'We help you build a strong social media presence and engage with your audience.',
            icon:assets.social_icon
        }
    ]

  return (
    <div id='services' className='flex relative flex-col px-4 sm:px-12 lg:px-24 xl:px-40 items-center gap-7 text-gray-700 dark:text-white pt-20 sm:pt-20 lg:pt-30'>

        {/* blury image visile in light mode  */}
        <img src={assets.bgImage2} alt="" className='absolute -z-1 -top-110 -left-70 dark:hidden' />
        <Title title={'How can we help?'} desc={'From strategy to execution to execution, we craft digital solutions that move your business forward'}/>

        {/* sericeCards are used here */}
        <div className='flex flex-col md:grid grid-cols-2'>
            {servicesData.map((service, index)=> {
                return <ServiceCard key={index} service={service} index={index}/>
            })}
        </div>


      
    </div>
  )
}

export default Services
