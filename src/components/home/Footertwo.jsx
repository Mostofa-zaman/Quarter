import React from 'react'
import Container from '../CommonComponents/Container'

const Footertwo = () => {
  return (
    <section className='bg-[#171b2aa7]'>
        <Container>
            <div className="flex flex-col md:flex-row py-6 md:py-8 justify-between items-center gap-2 md:gap-0">
                <div>
                    <p className='font-Nunito_sans font-normal text-[16px] text-[#ffffffea] text-center md:text-left'>
                        © TunaThemes 2021 All rights reserved.
                    </p>
                </div>
                <div>
                    <p className='font-Nunito_sans font-normal text-[16px] text-[#ffffffc8] text-center md:text-right'>
                        Terms of Use | Privacy Policy
                    </p>
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Footertwo
