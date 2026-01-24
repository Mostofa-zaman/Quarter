import React from "react";
import Container from "../CommonComponents/Container";

const PropertyDetailsVideo = () => {
  return (
    <section className="pb-10 md:pb-16">
      <Container>
        <div>
          <h2 className="text-xl font-semibold mb-6 border-l-4 border-orange-500 pl-3">
            Property Video
          </h2>

          {/* Video Placeholder */}
          <div className="w-full lg:w-[68%] h-64 lg:h-72 bg-gray-300 rounded-lg flex items-center justify-center mx-auto">
            <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-6 h-6 border-t-2 border-white animate-spin"></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDetailsVideo;
