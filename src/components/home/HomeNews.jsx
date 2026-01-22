import React from 'react'
import Container from '../CommonComponents/Container'
import { icons } from '../helpers/IconProvider'
import newsone from '../../assets/image/newsone.png'
import newstwo from '../../assets/image/newstwo.png'
import newsthree from '../../assets/image/newsthree.png'
import newsfour from '../../assets/image/newsfour.png'

const HomeNews = () => {
  const leftNews = [
    { img: newsone, category: 'Product Design', date: '02 Sep 2020', title: 'This consumer-focused blog gives clients' },
    { img: newstwo, category: 'Product Design', date: '02 Sep 2020', title: 'This consumer-focused blog gives clients' },
  ]

  const rightNews = [
    { img: newsthree, category: 'Web Developer', date: '02 Sep 2020', title: 'Have an ear to the ground on what real estate invest' },
    { img: newsfour, category: 'Estate Agencie', date: '02 Sep 2020', title: 'Appraisal skills and real estate career? McKissock' },
  ]

  return (
    <section className='py-10'>
      <Container>
        {/* Section Header */}
        <div className="text-center mb-10 px-4">
          <div className="bg-[#fff0ed] w-40 h-10 flex justify-center items-center rounded-2xl mx-auto">
            <p className='text-[16px] text-[#FF5A3C] font-bold font-Nunito_sans'>News & Blogs</p>
          </div>
          <h1 className='text-2xl md:text-[48px] font-poppins_sans font-bold mt-3'>
            See Our Latest News & Read Blogs
          </h1>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[35%65%] gap-6 lg:gap-10">

          {/* Left Column */}
          <div className="flex flex-col gap-6">
            {leftNews.map((item, i) => (
              <div key={i} className="relative bg-black/70 rounded overflow-hidden h-64 md:h-72">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <p className='font-poppins_sans font-medium text-sm text-white'>{item.category}</p>
                  <div className="py-1 px-3 bg-white rounded-full shadow">
                    <span className='font-Nunito_sans font-bold text-xs'>{item.date}</span>
                  </div>
                </div>
                <h4 className='absolute bottom-4 left-4 text-white font-poppins_sans font-bold text-base md:text-lg w-11/12 cursor-pointer'>
                  {item.title}
                </h4>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rightNews.map((item, i) => (
              <div key={i} className="relative bg-black/70 rounded overflow-hidden h-64 md:h-[560px]">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <p className='font-poppins_sans font-medium text-sm text-white'>{item.category}</p>
                  <div className="py-1 px-3 bg-white rounded-full shadow">
                    <span className='font-Nunito_sans font-bold text-xs'>{item.date}</span>
                  </div>
                </div>
                <h4 className='absolute bottom-12 left-4 text-white font-poppins_sans font-bold text-base md:text-lg w-11/12 cursor-pointer'>
                  {item.title}
                </h4>
                <button className='absolute bottom-4 left-4 flex items-center gap-2 text-white text-sm md:text-base'>
                  Read More <icons.FaGreaterThan className='shadow bg-white rounded-full p-1' size={12} color='black'/>
                </button>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  )
}

export default HomeNews
