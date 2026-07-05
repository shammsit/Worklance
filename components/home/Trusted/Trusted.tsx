export default function Trusted() {
  return (
    <section className="bg-white py-14">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center text-gray-500 uppercase tracking-widest">
          Trusted by professionals worldwide
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">

          {["Google","Microsoft","Amazon","Adobe"].map((company)=>(
            <div
              key={company}
              className="border rounded-xl py-6 text-center font-bold text-gray-500 hover:text-blue-600 transition"
            >
              {company}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}