import React from "react";
import Container from "../CommonComponents/Container";
import error from "../../assets/image/errorimg.png";

const ErrorParttwo = () => {
  return (
    <section className="pb-16 sm:pb-20 bg-gray-300">
      <Container>
        <div className="flex justify-center px-2">
          <img
            src={error}
            alt="Error"
            className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl object-contain"
          />
        </div>
      </Container>
    </section>
  );
};

export default ErrorParttwo;
