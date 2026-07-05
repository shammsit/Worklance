export default function Stats() {
  const stats = [
    { number: "10K+", label: "Freelancers" },
    { number: "5K+", label: "Clients" },
    { number: "20K+", label: "Projects Completed" },
    { number: "4.8★", label: "Average Rating" },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item) => (
            <div
              key={item.label}
              className="text-center p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-4xl font-bold text-blue-600">
                {item.number}
              </h2>

              <p className="text-gray-600 mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}