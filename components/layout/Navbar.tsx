"use client";

import Link from "next/link";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="w-full">
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-6 px-6">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-green-400">
          FloraVision<span className="text-white">.</span>
        </h1>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8 text-white">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/">Plants Type</Link></li>
          <li><Link href="/">More</Link></li>
          <li><Link href="/">Contact</Link></li>
        </ul>

        {/* Icons */}
        <div className="hidden md:flex gap-5 text-xl">
          <FaSearch className="cursor-pointer hover:text-green-400 transition" />
          <FaShoppingCart className="cursor-pointer hover:text-green-400 transition" />
          <FaUser className="cursor-pointer hover:text-green-400 transition" />
        </div>
      </nav>
    </header>
  );
}