import React from 'react'
import Container from '../CommonComponents/Container'
import lee from '../../assets/image/lee.png'
import jee from '../../assets/image/jee.png'
import eee from '../../assets/image/eee.png'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import ClientsReusable from '../reusable/ClientsReusable';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const PrevArrow = ({ onClick }) => (
    <div 
        onClick={onClick}
        className="absolute left-0 md:-left-8 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
    >
        <FaArrowLeft className="text-3xl md:text-[50px] text-black bg-white shadow-lg rounded-full p-2" />
    </div>
);

const NextArrow = ({ onClick }) => (
    <div 
        onClick={onClick}
        className="absolute right-0 md:-right-8 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
    >
        <FaArrowRight className="text-3xl md:text-[50px] text-black bg-white shadow-lg rounded-full p-2" />
    </div>
);

const HomeClient = () => {
    const images = [lee, jee, eee, lee, jee, eee]; // example repeat

    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
        responsive: [
            {
                breakpoint: 1024, // tablets
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 640, // mobile
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };

    return (
        <section className='py-10 bg-[#F8F8F8]'>
            <Container>
                <div className="text-center">
                    <h1 className='font-poppins_sans font-bold text-3xl md:text-[45px]'>
                        Client's Testimonial
                    </h1>
                    <p className='font-Nunito_sans font-normal text-base md:text-[16px] mt-2'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                    </p>
                </div>

                <div className="pt-10">
                    <Slider {...settings}>
                        {images.map((img, i) => (
                            <div key={i} className="px-2 md:px-4">
                                <ClientsReusable img={img} />
                            </div>
                        ))}
                    </Slider>
                </div>
            </Container>
        </section>
    )
}

export default HomeClient
