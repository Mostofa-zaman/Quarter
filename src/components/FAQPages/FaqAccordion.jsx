import React from 'react'
import Container from '../CommonComponents/Container'
import { useState } from "react";
const FaqAccordion = () => {

     const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Is it possible to purchase a home in MO with no money down ?",
      answer:
        "  Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum sem. Duis elementum tortor eget condimentum tempor. Praesent sollicitudin lectus ut pharetra pulvinar. Donec et libero ligula. Vivamus semper at orci at placerat.Placeat Lorem ipsum dolor sit amet onsectetur adipisicing elit. Quod libero amet, laborum qui nulla quae alias tempora."
    },
    {
      question: "What are the benefits to paying off a mortgage early?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum "
    },
    {
      question: "How do I list my rental home on your site. I used to have an account?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum "
    },
    {
      question: "Is it possible to purchase a home in MO with no money down ?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum "
    },
    {
      question: "ou can arrange a service visit, find out what’s happening with you?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum "
    },
    {
      question: "Can I manage my account online?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum "
    },
    {
      question: "What are the benefits to paying off a mortgage early?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum "
    },
    {
      question: "How do I list my rental home on your site. I used to have an account with?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum "
    },
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  return (
   <section className='pt-10 pb-40'>
    <Container>
        <div className="">

      <div className="pb-8">
              <h2 className='text-center  text-[45px] font-poppins_sans font-bold'>Frequently Asked Questions</h2>
              <p className='   text-center pt-2 font-Nunito_sans font-normal text-[16px]'>Lorem ipsum dolor sit amet, consectetur adipisicing</p>
            </div>
              <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-6 space-y-3">
      {faqData.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border border-gray-200 rounded-md overflow-hidden">
            {/* Header */}
            <button
              onClick={() => toggle(index)}
              className={`flex justify-between items-center w-full px-4 py-4 text-left transition 
                ${isOpen ? "bg-orange-500 text-white" : "bg-gray-50 text-gray-800"}
              `}
            >
              <span className="font-medium">{item.question}</span>
              <span className="text-xl">{isOpen ? "−" : "+"}</span>
            </button>

            {/* Content */}
            <div
              className={`transition-all duration-300 overflow-hidden 
                ${isOpen ? "max-h-40 px-4 py-3 opacity-100" : "max-h-0 opacity-0"}
              `}
            >
              <p className="text-gray-700 text-sm leading-relaxed">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
        </div>
    </Container>
   </section>
  )
}

export default FaqAccordion