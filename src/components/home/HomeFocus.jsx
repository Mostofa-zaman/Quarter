import React from 'react'
import Container from '../CommonComponents/Container'
import dreemigm from '../../assets/image/dreamone.png'
import focusone from '../../assets/image/focusone.png'
import focustwo from '../../assets/image/focustwo.png'
import focusthree from '../../assets/image/focusthree.png'

import FocusReusable from '../reusable/FocusReusable'

const HomeFocus = () => {
  return (
    <section className='py-10'>
      <Container>
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className='text-3xl md:text-[45px] font-poppins_sans font-bold'>
            Our Main Focus
          </h1>
          <div className="flex justify-center my-4">
            <img src={dreemigm} alt="Dream Icon" className="w-24 md:w-auto" />
          </div>
          <p className='font-Nunito_sans font-normal text-base md:text-[16px]'>
            Lorem ipsum dolor sit amet, consectetur adipisicing
          </p>
        </div>

        {/* Focus Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          <FocusReusable title='Buy a home' img={focusone}/>
          <FocusReusable title='Rent a home' img={focustwo}/>
          <FocusReusable title='Sell a home' img={focusthree}/>
        </div>
      </Container>
    </section>
  )
}

export default HomeFocus
