export default function FeaturedFreelancers() {
  const freelancers = [
    {
      name: "Sarah Johnson",
      skill: "UI/UX Designer",
      rating: "4.9",
      price: "$40/hr",
    },
    {
      name: "Michael Lee",
      skill: "Full Stack Developer",
      rating: "5.0",
      price: "$60/hr",
    },
    {
      name: "Emily Davis",
      skill: "Content Writer",
      rating: "4.8",
      price: "$25/hr",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Freelancers
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {freelancers.map((user) => (
            <div
              key={user.name}
              className="bg-gray-50 rounded-2xl shadow p-8 hover:shadow-xl transition"
            >
              <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold mx-auto">
                {user.name.charAt(0)}
              </div>

              <h3 className="text-2xl font-bold text-center mt-5">
                {user.name}
              </h3>

              <p className="text-center text-gray-600">
                {user.skill}
              </p>

              <div className="flex justify-between mt-6">
                <span>⭐ {user.rating}</span>
                <span className="font-bold">{user.price}</span>
              </div>

              <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700">
                View Profile
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}