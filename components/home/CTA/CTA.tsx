export default function CTA() {
  return (
    <section className="bg-blue-600 py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold text-white">
          Ready to Start Your Journey?
        </h2>

        <p className="text-blue-100 mt-6 text-xl">
          Join thousands of freelancers and businesses using Worklance.
        </p>

        <div className="mt-10 flex justify-center gap-5">

          <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
            Hire a Freelancer
          </button>

          <button className="border border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition">
            Become a Freelancer
          </button>

        </div>

      </div>
    </section>
  );
}