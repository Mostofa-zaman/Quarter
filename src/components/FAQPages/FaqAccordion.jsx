import React, { useState } from "react";
import Container from "../CommonComponents/Container";

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Is it possible to purchase a home in MO with no money down ?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue, sed luctus lectus congue. Integer convallis condimentum sem. Duis elementum tortor eget condimentum tempor.",
    },
    {
      question: "What are the benefits to paying off a mortgage early?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue.",
    },
    {
      question:
        "How do I list my rental home on your site. I used to have an account?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue.",
    },
    {
      question: "Is it possible to purchase a home in MO with no money down ?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue.",
    },
    {
      question:
        "You can arrange a service visit, find out what’s happening with you?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue.",
    },
    {
      question: "Can I manage my account online?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue.",
    },
    {
      question: "What are the benefits to paying off a mortgage early?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue.",
    },
    {
      question:
        "How do I list my rental home on your site. I used to have an account with?",
      answer:
        "Maecenas quis viverra metus, et efficitur ligula. Nam congue augue et ex congue.",
    },
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="pt-10 md:pt-14 pb-24 md:pb-40">
      <Container>
        {/* Heading */}
        <div className="pb-6 md:pb-8 px-2">
          <h2 className="text-center text-[28px] sm:text-[34px] md:text-[45px] font-poppins_sans font-bold">
            Frequently Asked Questions
          </h2>
          <p className="text-center pt-2 font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px]">
            Lorem ipsum dolor sit amet, consectetur adipisicing
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-full md:max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-4 sm:p-6 space-y-3">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-md overflow-hidden"
              >
                {/* Header */}
                <button
                  onClick={() => toggle(index)}
                  className={`flex justify-between items-center w-full px-3 sm:px-4 py-3 sm:py-4 text-left transition
                  ${
                    isOpen
                      ? "bg-orange-500 text-white"
                      : "bg-gray-50 text-gray-800"
                  }`}
                >
                  <span className="font-medium text-sm sm:text-base pr-2">
                    {item.question}
                  </span>
                  <span className="text-lg sm:text-xl shrink-0">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Content */}
                <div
                  className={`transition-all duration-300 overflow-hidden
                  ${
                    isOpen
                      ? "max-h-48 px-3 sm:px-4 py-3 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FaqAccordion;
