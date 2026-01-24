import React from "react";
import Container from "../CommonComponents/Container";

const PropertyReviewFrom = () => {
  return (
    <section className="pb-30">
      <Container>
        <div className="grid grid-cols-1">
          <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 border-l-4 border-orange-500 pl-3">
              Write A Review
            </h2>

            <form className="space-y-4">
              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Your Name*</label>
                  <input
                    type="text"
                    className="w-full mt-1 border-b border-gray-300 focus:border-orange-500 outline-none py-2 px-2 sm:px-3 rounded-sm"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Email Address</label>
                  <input
                    type="email"
                    className="w-full mt-1 border-b border-gray-300 focus:border-orange-500 outline-none py-2 px-2 sm:px-3 rounded-sm"
                  />
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="text-sm font-medium">Write Comment</label>
                <textarea
                  className="w-full mt-1 border-b border-gray-300 focus:border-orange-500 outline-none py-2 px-2 sm:px-3 rounded-sm resize-none"
                  rows="4"
                ></textarea>
              </div>

              {/* Checkbox */}
              <div className="flex items-start space-x-2 text-sm">
                <input type="checkbox" className="mt-1" />
                <span>
                  Save my name, email, and website in this browser for the next
                  time.
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition w-full md:w-auto"
              >
                Post Comment
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyReviewFrom;
