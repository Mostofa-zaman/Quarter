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
    <section className="pb-30">
      <Container>
        <div className="grid grid-cols-[65%]">
          <div>
            <h2 className="text-xl font-semibold mb-4 border-l-4 border-orange-500 pl-3">
              Reviews
            </h2>

            {reviewsData.map((review) => (
              <div key={review.id} className="flex space-x-4 mb-6">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gray-300" />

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

                  <p className="text-gray-700 mt-1">{review.comment}</p>

                  <hr className="mt-4" />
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
