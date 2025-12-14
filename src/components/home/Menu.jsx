import React from 'react'
import Container from '../CommonComponents/Container'
import logo from '../../assets/image/logo.png'
import {  NavLink } from 'react-router'
import { icons } from '../helpers/IconProvider'

const Menu = () => {
    return (
        <section className='py-6 fixed top-20 z-100 bg-white w-full'>
            <Container>
                <div className="flex justify-between ">
                    <div className=" flex items-center gap-2">
                        <picture>
                            < img className='items-center' src={logo} alt="" />
                        </picture>
                        <h1 className='font-poppins_sans font-bold text-[30px]'> Quarter</h1>
                    </div>
  
                <div className=" flex gap-4 items-center  ">
                        <NavLink to="/"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans  coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } > Home </NavLink>
                        <NavLink to="/about"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                        } > About </NavLink>
                        <NavLink to="/properties"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } > Properties </NavLink>
                                <NavLink to="/propertylist"
                                    className={({ isActive }) =>
                                        `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                                    } > Property-List </NavLink>
                                <NavLink to="/propertydetails"
                                    className={({ isActive }) =>
                                        `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                                    } > Property-Details </NavLink>
                            <NavLink to="/blog"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } > Blog </NavLink>
                            <NavLink to="/servise"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } > Servise </NavLink>
                            <NavLink to="/agent"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } > Agent </NavLink>
                            <NavLink to="/pages"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } >FAQ-Pages </NavLink>
                        <NavLink to="/error"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } > Error </NavLink>
                        <NavLink to="/contact"
                            className={({ isActive }) =>
                                `text-[16px] font-bold font-Nunito_sans coursor-pointer ${isActive ? "text-[#FF5A3C]" : "text-black"}`
                            } > Contact </NavLink>
                       
                        <div className="flex gap-4">
                            <icons.MdPersonOutline className='shadow  p-2' size={30} />
                            <icons.FaRegHeart  className='shadow p-2' size={30} color='red'/>
                            <icons.CiSearch  className='shadow p-2' size={30}/>
                        </div>
                    </div>

                </div>
            </Container>
        </section>
    )
}

export default Menu