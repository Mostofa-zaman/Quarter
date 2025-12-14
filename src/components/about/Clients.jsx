import React from 'react'
import Container from '../CommonComponents/Container'
import lee from '../../assets/image/lee.png'
import jee from '../../assets/image/jee.png'
import eee from '../../assets/image/eee.png'
import { icons } from '../helpers/IconProvider'
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import ClientsReusable from '../reusable/ClientsReusable';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";


const PrevArrow = ({ onClick }) => (
    <div 
        onClick={onClick}
        className="absolute -left-18 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
    >
        <FaArrowLeft className="text-[50px] text-black bg-white shadow-lg rounded-full p-2" />
    </div>
);

const NextArrow = ({ onClick }) => (
    <div 
        onClick={onClick}
        className="absolute -right-18 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
    >
        <FaArrowRight className="text-[50px] text-black bg-white shadow-lg rounded-full p-2" />
    </div>
);



const Clients = () => {
    var settings = {
       
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,

         prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />
    };
    return (
        <section className='py-10 bg-[#F8F8F8]'>
            <Container>
                <div className="">
                    <div className=" text-center">
                        <h1 className='font-poppins_sans font-bold text-[45px]'>Client,s Testimonial</h1>
                        <p className='font-Nunito_sans  font-normal text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipisicing</p>
                    </div>
                    <div className=" gap-10 pt-10">


                         <Slider {...settings}>

                            {[1,2,3,4,5,6].map((_, i) => (
                                <div key={i} className="px-4">
                                    <ClientsReusable img={(lee,jee,eee)} />
                                </div>
                            ))}

                        </Slider>
                        
                        {/* <Slider {...settings} >
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                        <div className="px-4">
                                <ClientsReusable />
                        </div>
                           
                            
                        </Slider> */}

                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Clients