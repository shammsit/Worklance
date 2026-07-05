export default function Testimonials() {
  const reviews = [
    {
      name: "John Smith",
      role: "Business Owner",
      review:
        "Worklance helped me find an amazing developer within a day. The process was simple and secure.",
    },
    {
      name: "Sarah Johnson",
      role: "Freelancer",
      review:
        "I've completed multiple projects on Worklance. The platform is fast, modern, and easy to use.",
    },
    {
      name: "David Lee",
      role: "Startup Founder",
      review:
        "The quality of freelancers is excellent. I highly recommend Worklance to growing businesses.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          What Our Users Say
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Trusted by freelancers and businesses worldwide.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-600 italic">
                "{review.review}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold text-lg">
                  {review.name}
                </h3>

                <p className="text-gray-500">
                  {review.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}