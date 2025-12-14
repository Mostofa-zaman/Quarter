import React from 'react'
import lee from '../../assets/image/lee.png'
import { icons } from '../helpers/IconProvider'
const ClientsReusable = ({img}) => {
    return (
        <div>

            <div className="p-14 shadow  bg-white rounded">
                <div className="absolute">

                    <icons.TfiQuoteLeft color='red' />
                </div>
                <p className='font-Nunito_sans  font-normal text-[18px] max-w-[295px]'>recious ipsum dolor sit amet
                    consectetur adipisicing elit, sed dos
                    mod tempor incididunt ut labore et
                    dolore magna aliqua. Ut enim ad min
                    veniam, quis nostrud Precious ips
                    um dolor sit amet, consecte</p>
                <div className="flex items-center gap-8 pt-8">

                    <picture >
                        <img className='w-20 h-20 rounded-full shadow' src={img} alt="" />
                    </picture>

                    <div className="">
                        <h5 className='font-Nunito_sans  font-bold text-[22px]'>Lee Barners</h5>
                        <p className='font-Nunito_sans  font-normal text-[14px]'>SELLING AGENTING</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ClientsReusable