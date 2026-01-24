import React from "react";
import Container from "../CommonComponents/Container";

const reviewsData = [
  {
    id: 1,
    name: "Tom Wilson",
    date: "June 28, 2020",
    rating: 4,
    comment:
      "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors.",
  },
  {
    id: 2,
    name: "Tom Wilson",
    date: "June 28, 2020",
    rating: 4,
    comment:
      "The second bedroom is a corner room with double windows. The kitchen has fabulous space, new appliances, and a laundry area. Other features include rich herringbone floors.",
  },
];

const PropertyDetailsReview = () => {
  return (
    <section className="pb-16 md:pb-30">
      <Container>
        {/* wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-[65%]">
          <div>
            <h2 className="text-xl font-semibold mb-6 border-l-4 border-orange-500 pl-3">
              Reviews
            </h2>

            {reviewsData.map((review) => (
              <div
                key={review.id}
                className="flex flex-col sm:flex-row gap-4 mb-8"
              >
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gray-300 shrink-0" />

                <div>
                  <h3 className="font-semibold">{review.name}</h3>

                  {/* Rating */}
                  <div className="flex space-x-1 text-yellow-500 text-sm">
                    {Array(review.rating)
                      .fill(0)
                      .map((_, i) => (
                        <span key={i}>⭐</span>
                      ))}
                  </div>

                  <p className="text-gray-500 text-sm">{review.date}</p>

                  <p className="text-gray-700 mt-2 leading-relaxed">
                    {review.comment}
                  </p>

                  <hr className="mt-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PropertyDetailsReview;
