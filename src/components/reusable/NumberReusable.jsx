import React from 'react'
import numone from '../../assets/image/numone.png'
const NumberReusable = ( {num, pera ,img}) => {
    return (
        <div>

            <div className="bg-white focus:outline-none focus:ring-20 duration-300 hover:-translate-y-5 focus:ring-blue-500  shadow w-[295px] h-[335px] items-center justify-center ">
                <div className="flex pt-15 justify-center">
                    <picture>
                        <img src={img} alt="" />
                    </picture>
                </div>
                <span className='flex  justify-center pt-6 mb-2 font-poppins_sans font-bold text-[42px]'>{num}</span>
                <p className='font-Nunito_sans  font-bold text-[16px] flex justify-center'>{pera}</p>
            </div>
        </div>
    )
}

export default NumberReusable