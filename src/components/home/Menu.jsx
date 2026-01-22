import React, { useState } from "react";
import Container from "../CommonComponents/Container";
import logo from "../../assets/image/logo.png";
import { NavLink } from "react-router-dom";
import { icons } from "../helpers/IconProvider";


const Menu = () => {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `block py-3 text-[16px] font-bold font-Nunito_sans ${
      isActive ? "text-[#FF5A3C]" : "text-black"
    }`;

  return (
    <>
      {/* ===== MAIN NAVBAR ===== */}
      <section className="py-6 fixed top-20 z-[100] bg-white w-full shadow">
        <Container>
          <div className="flex justify-between items-center">

            {/* LOGO */}
            <div className="flex items-center gap-2">
              <img src={logo} alt="logo" className="w-[40px]" />
              <h1 className="font-poppins_sans font-bold text-[24px] md:text-[30px]">
                Quarter
              </h1>
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex gap-4 items-center">
              <NavLink to="/" className={navClass}>Home</NavLink>
              <NavLink to="/about" className={navClass}>About</NavLink>
              <NavLink to="/properties" className={navClass}>Properties</NavLink>
              <NavLink to="/propertylist" className={navClass}>Property-List</NavLink>
              <NavLink to="/propertydetails" className={navClass}>Property-Details</NavLink>
              <NavLink to="/blog" className={navClass}>Blog</NavLink>
              <NavLink to="/servise" className={navClass}>Servise</NavLink>
              <NavLink to="/agent" className={navClass}>Agent</NavLink>
              <NavLink to="/pages" className={navClass}>FAQ-Pages</NavLink>
              <NavLink to="/error" className={navClass}>Error</NavLink>
              <NavLink to="/contact" className={navClass}>Contact</NavLink>

              <div className="flex gap-4 ml-2">
                <icons.MdPersonOutline className="shadow p-2" size={28} />
                <icons.FaRegHeart className="shadow p-2" size={28} color="red" />
                <icons.CiSearch className="shadow p-2" size={28} />
              </div>
            </div>

            {/* MOBILE MENU ICON */}
            <div className="lg:hidden">
              <icons.HiOutlineMenuAlt3
                size={32}
                className="cursor-pointer"
                onClick={() => setOpen(true)}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ===== OVERLAY ===== */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-[998]"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ===== MOBILE SLIDE MENU ===== */}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white z-[999] transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center px-5 py-4 border-b">
          <h2 className="font-poppins_sans font-bold text-[22px]">Menu</h2>
          <icons.IoClose
            size={28}
            className="cursor-pointer"
            onClick={() => setOpen(false)}
          />
        </div>

        {/* LINKS */}
        <div className="px-5">
          <NavLink onClick={() => setOpen(false)} to="/" className={navClass}>Home</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/about" className={navClass}>About</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/properties" className={navClass}>Properties</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/propertylist" className={navClass}>Property-List</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/propertydetails" className={navClass}>Property-Details</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/blog" className={navClass}>Blog</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/servise" className={navClass}>Servise</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/contact" className={navClass}>Contact</NavLink>
        </div>

        {/* SOCIAL ICONS */}
        <div className="absolute bottom-6 left-5 flex gap-4">
          <icons.FaFacebookF size={20} />
          <icons.CiTwitter size={22} />
          <icons.FaVimeoV size={20} />
        </div>
      </div>
    </>
  );
};

export default Menu;
