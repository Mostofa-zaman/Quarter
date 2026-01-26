import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";
import { FaSearch } from "react-icons/fa";
import PropertyCard from "../reusable/PropertyCard";

const PropertiesInformation = () => {
  return (
    <section className="pb-24 md:pb-40">
      <Container>
        {/* ======= Top Header ======= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
          <div className="pt-10 md:pt-20">
            <h2 className="text-[22px] font-poppins_sans font-bold">
              Advance Information
            </h2>
            <p className="font-Nunito_sans text-[12px]">
              About 9,620 results (0.62 seconds)
            </p>
          </div>

          <div className="pt-4 md:pt-20 flex flex-wrap md:flex-nowrap gap-4 md:gap-8 md:justify-end items-center">
            <div className="flex items-center gap-2">
              <p>Per Page:</p>
              <select className="px-2 py-2 outline-0 border-2">
                <option>12</option>
                <option>16</option>
                <option>14</option>
                <option>18</option>
                <option>20</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <p>Sort By:</p>
              <select className="px-2 py-2 outline-0 border-2">
                <option>Best Match</option>
                <option>Low Price</option>
                <option>High Price</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <icons.FaSliders />
              <icons.FaSliders />
            </div>
          </div>
        </div>

        {/* ======= Main Content ======= */}
        <div className="grid grid-cols-1 lg:grid-cols-[30%_68%] gap-6">
          
          {/* ===== Sidebar ===== */}
          <div className="shadow p-4 h-fit">
            {/* sidebar content unchanged */}
            {/* তোমার existing sidebar code এখানেই থাকবে */}
          </div>

          {/* ===== Property Section ===== */}
          <div>
            {/* Search */}
            <div className="flex items-center bg-white rounded-xl p-4 mb-6 shadow-sm">
              <input
                type="text"
                placeholder="Search For More Properties"
                className="flex-1 outline-none text-sm"
              />
              <FaSearch className="w-5 h-5 text-gray-500" />
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-11">
              <PropertyCard />
              <PropertyCard />
              <PropertyCard />
              <PropertyCard />
              <PropertyCard />
              <PropertyCard />
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-10 gap-3 text-sm flex-wrap">
              <button className="px-3 py-1.5 border bg-slate-400 hover:bg-slate-600 text-white text-xl rounded-full">
                ←
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                1
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                2
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                3
              </button>
              <button className="px-3 py-1.5 border rounded-full hover:bg-orange-500">
                4
              </button>
              <button className="px-3 py-1.5 border bg-slate-400 hover:bg-slate-600 text-white text-xl rounded-full">
                →
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertiesInformation;
