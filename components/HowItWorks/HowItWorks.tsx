import { FaClipboardList, FaUserCheck, FaCreditCard, FaCheckCircle } from "react-icons/fa";

const steps = [
  {
    icon: FaClipboardList,
    title: "Post Your Project",
    description: "Describe your project and what you need.",
  },
  {
    icon: FaUserCheck,
    title: "Hire a Freelancer",
    description: "Choose the best freelancer based on skills and reviews.",
  },
  {
    icon: FaCreditCard,
    title: "Secure Payment",
    description: "Your payment stays protected until the work is completed.",
  },
  {
    icon: FaCheckCircle,
    title: "Receive Your Work",
    description: "Approve the work and release the payment.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          How Worklance Works
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Hiring freelancers has never been easier.
        </p>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="bg-white rounded-2xl shadow p-8 text-center hover:shadow-xl transition"
              >
                <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto text-2xl">
                  <Icon />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {index + 1}. {step.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}