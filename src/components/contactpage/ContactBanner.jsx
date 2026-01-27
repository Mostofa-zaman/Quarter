import React from "react";
import Container from "../CommonComponents/Container";
import PropertyBannersReusable from "../reusable/PropertyBannersReusable";

const ContactBanner = () => {
  return (
    <section className="py-10 sm:py-12 md:py-16">
      <Container>
        <div className="flex justify-center text-center px-2">
          <PropertyBannersReusable
            title="Contact Us"
            pera="Pages"
            peratwo="Contact Us"
          />
        </div>
      </Container>
    </section>
  );
};

export default ContactBanner;
