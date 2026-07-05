"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-6xl font-extrabold leading-tight">
            Hire Experts.
            <br />
            Build Anything.
          </h1>

          <p className="mt-6 text-xl text-blue-100 max-w-2xl mx-auto">
            Worklance connects businesses with talented freelancers from around
            the world.
          </p>

          <div className="mt-10 flex justify-center">
            <input
              type="text"
              placeholder="Search for Web Development, Logo Design..."
              className="w-full max-w-xl px-5 py-4 rounded-l-xl text-gray-800 outline-none"
            />

            <button className="bg-green-500 hover:bg-green-600 px-8 rounded-r-xl font-semibold">
              Search
            </button>
          </div>

          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <span className="bg-white/20 px-4 py-2 rounded-full">
              Web Development
            </span>

            <span className="bg-white/20 px-4 py-2 rounded-full">
              Graphic Design
            </span>

            <span className="bg-white/20 px-4 py-2 rounded-full">
              AI Services
            </span>

            <span className="bg-white/20 px-4 py-2 rounded-full">
              Video Editing
            </span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}