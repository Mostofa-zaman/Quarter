import React from "react";
import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

export const AboutPage = () => {
  return (
    <section className="bg-[#a4a4d1] py-10 sm:py-12 md:py-16">
      <Container>
        <div className="flex justify-center text-center px-2">
          <PropertyBannersReusable
            title="About us"
            pera="Pages"
            peratwo="About Us"
          />
        </div>
      </Container>
    </section>
  );
};
export default AboutPage;