import React from 'react'
import Container from '../CommonComponents/Container'

const Footertwo = () => {
  return (
    <section className='bg-[#171b2aa7]'>
        <Container>
            <div className="flex py-8 justify-between">
                <div className="">
                    <p className='font-Nunito_sans  font-normal text-[16px] text-[#ffffffea]'> © TunaThemes 2021 All rights reserved.</p>
                </div>
                <div className="">
                    <p className='font-Nunito_sans  font-normal text-[16px] text-[#ffffffc8]'>Terms of Use | rivacy Policy</p>
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Footertwo