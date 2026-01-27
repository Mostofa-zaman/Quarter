import React from "react";
import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const FaqBanner = () => {
  return (
    <section className="bg-sky-200 py-10 sm:py-12 md:py-16">
      <Container>
        <div className="flex justify-center text-center px-2">
          <PropertyBannersReusable
            title="Faq page"
            pera="Pages"
            peratwo="Faq page"
          />
        </div>
      </Container>
    </section>
  );
};

export default FaqBanner;
