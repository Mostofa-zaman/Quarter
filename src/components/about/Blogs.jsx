import React from "react";
import Container from "../CommonComponents/Container";
import BlogReusable from "../reusable/BlogReusable";
import leadingthree from "../../assets/image/leadingthree.png";

const Blogs = () => {
  return (
    <section className="py-10 sm:py-14 md:py-20">
      <Container>
        <div>
          {/* Heading */}
          <div className="text-center px-2 mb-6 sm:mb-8 md:mb-10">
            <h1 className="font-poppins_sans font-bold text-[28px] sm:text-[34px] md:text-[45px]">
              Read From Blogs
            </h1>
            <p className="font-Nunito_sans font-normal text-[14px] sm:text-[15px] md:text-[16px] mt-2">
              Lorem ipsum dolor sit amet, consectetur adipisicing
            </p>
          </div>

          {/* Blogs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 pb-10 sm:pb-12 md:pb-20">
            <BlogReusable
              title="Get Best Advertiser In Your Side Pocket"
              pera="Side Pocket"
              img={leadingthree}
            />
            <BlogReusable
              title="Realtors, you know you can’t be good at your"
              pera="Side Pocket"
              img={leadingthree}
            />
            <BlogReusable
              title="More value to your clients Happy reading!"
              pera="Side Pocket"
              img={leadingthree}
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Blogs;
