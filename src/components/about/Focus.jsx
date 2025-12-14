import React from 'react'
import Container from '../CommonComponents/Container'
import { icons } from '../helpers/IconProvider'
import dreemigm from '../../assets/image/dreamone.png'
import focusone from '../../assets/image/focusone.png'
import focustwo from '../../assets/image/focustwo.png'
import focusthree from '../../assets/image/focusthree.png'

import FocusReusable from '../reusable/FocusReusable'
const Focus = () => {
    return (
        <section className='py-5'>
            <Container>
                <div className="">
                    <div className=" justify-center items-center text-center">
                        <h1 className='absolute pl-[490px]  text-[45px] font-poppins_sans font-bold '>Our Main Focus</h1>
                        {/* <icons.FaHome size={40}  className=' ml-162'/> */}
                        <div className="items-center justify-center pl-[630px] ">
          
                            <img src={dreemigm} alt="" />
                        </div>
                        <p className='pt-8 font-Nunito_sans font-normal text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipisicing</p>
                    </div>
                    <div className="grid grid-cols-3 gap-10">
                       <FocusReusable title='Buy a home' img={focusone}/>
                       <FocusReusable title='Rent a home' img={focustwo}/>
                       <FocusReusable title='Sell a home' img={focusthree}/>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Focus