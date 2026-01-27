import React from "react";
import Container from "../CommonComponents/Container";
import { icons } from "../helpers/IconProvider";

const ContactFrom = () => {
  return (
    <section className="pb-20 sm:pb-28 md:pb-40">
      <Container>
        <div>
          <div className="bg-white shadow-xl rounded-lg p-6 sm:p-8 md:p-10 max-w-full md:max-w-6xl mx-auto mt-6 sm:mt-8 md:mt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">

              {/* LEFT SIDE INFO */}
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
                  Feel free to contact <br /> us for any query.
                </h2>

                <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 hover:bg-orange-50 rounded-lg">
                    <span className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-orange-500 text-white rounded-full text-lg sm:text-xl">
                      <icons.FiPhone />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm sm:text-base">
                        Phone Number:
                      </p>
                      <p className="text-gray-600 text-xs sm:text-sm">
                        Head office: (210) 123 451
                      </p>
                    </div>
                  </div>

                  {/* Mail */}
                  <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg hover:bg-orange-50">
                    <span className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-orange-500 text-white rounded-full text-lg sm:text-xl">
                      <icons.FiMail />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm sm:text-base">
                        Mail Address:
                      </p>
                      <p className="text-gray-600 text-xs sm:text-sm">
                        weebcyenvato12@gmail.com
                      </p>
                    </div>
                  </div>

                  {/* Office */}
                  <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg hover:bg-orange-50">
                    <span className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-orange-500 text-white rounded-full text-lg sm:text-xl">
                      <icons.FiUser />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm sm:text-base">
                        Office Address:
                      </p>
                      <p className="text-gray-600 text-xs sm:text-sm">
                        254 Lillian Blvd, Holbrook
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE FORM */}
              <form className="space-y-3 sm:space-y-4 md:space-y-4">
                {/* Name Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="First Name*"
                      className="w-full border border-gray-200 rounded-md py-2.5 sm:py-3 px-3 sm:px-4 pr-10 focus:ring-2 focus:ring-orange-400 outline-none text-sm sm:text-base"
                    />
                    <icons.FiUser className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 text-gray-400 text-lg sm:text-base" />
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Last Name*"
                      className="w-full border border-gray-200 rounded-md py-2.5 sm:py-3 px-3 sm:px-4 pr-10 focus:ring-2 focus:ring-orange-400 outline-none text-sm sm:text-base"
                    />
                    <icons.FiUser className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 text-gray-400 text-lg sm:text-base" />
                  </div>
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Mail Address"
                      className="w-full border border-orange-400 rounded-md py-2.5 sm:py-3 px-3 sm:px-4 pr-10 focus:ring-2 focus:ring-orange-400 outline-none text-sm sm:text-base"
                    />
                    <icons.FiMail className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 text-orange-500 text-lg sm:text-base" />
                  </div>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full border border-gray-200 rounded-md py-2.5 sm:py-3 px-3 sm:px-4 pr-10 focus:ring-2 focus:ring-orange-400 outline-none text-sm sm:text-base"
                    />
                    <icons.FiPhone className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 text-gray-400 text-lg sm:text-base" />
                  </div>
                </div>

                {/* Properties */}
                <div className="relative">
                  <select className="w-full border border-gray-200 rounded-md py-2.5 sm:py-3 px-3 sm:px-4 appearance-none focus:ring-2 focus:ring-orange-400 outline-none text-sm sm:text-base">
                    <option>Choose Properties</option>
                    <option>Villa</option>
                    <option>Apartment</option>
                    <option>Commercial</option>
                  </select>
                  <icons.FiChevronDown className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 text-gray-400 text-lg sm:text-base pointer-events-none" />
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    rows="4"
                    placeholder="Enter Message"
                    className="w-full border border-gray-200 rounded-md py-2.5 sm:py-3 px-3 sm:px-4 pr-10 focus:ring-2 focus:ring-orange-400 outline-none text-sm sm:text-base"
                  ></textarea>
                  <icons.FiMessageSquare className="absolute right-3 sm:right-4 top-2.5 sm:top-4 text-gray-400 text-lg sm:text-base" />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="bg-orange-500 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-md flex items-center gap-2 hover:bg-orange-600 transition text-sm sm:text-base"
                >
                  Submit Request <icons.FiArrowRight />
                </button>
              </form>

            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactFrom;
