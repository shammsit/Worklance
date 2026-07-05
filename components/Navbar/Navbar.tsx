"use client";

import Link from "next/link";
import { FaBars } from "react-icons/fa";
import Logo from "../Common/Logo";

export default function Navbar() {
  return (
    <nav className="sticky top-0 bg-white shadow-md border-b z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <Logo />

        <div className="hidden md:flex gap-8 font-medium">
          <Link href="/">Home</Link>
          <Link href="#">Browse</Link>
          <Link href="#">Find Talent</Link>
          <Link href="#">Become Seller</Link>
        </div>

        <div className="hidden md:flex gap-3">
          <button className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50">
            Login
          </button>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Sign Up
          </button>
        </div>

        <button className="md:hidden text-2xl">
          <FaBars />
        </button>

      </div>
    </nav>
  );
}