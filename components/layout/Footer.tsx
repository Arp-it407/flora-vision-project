import Link from "next/link";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import Button from "@/components/ui/Button";

export default function Footer() {
  return (
    <footer className="bg-[#0B1D13] mt-24 pt-16 pb-8">
        <br></br>
        <br></br>
      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-18">
            
          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-bold text-green-400">
              FloraVision<span className="text-white">.</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-7">
              From lush indoor greens to vibrant outdoor blooms, our
              plants are crafted to thrive and elevate your living
              environment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li>
                <Link href="/">Home</Link>
              </li>

              <li>
                <Link href="/">Type's Of Plant's</Link>
              </li>

              <li>
                <Link href="/">Contact</Link>
              </li>

              <li>
                <Link href="/">Privacy</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              For Every Update
            </h3>

            <div className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Enter Email"
                className="bg-[#17331E] border border-green-700 rounded-full px-5 py-3 outline-none focus:border-green-400"
              />

              <Button>Subscribe</Button>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-8">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#17331E] flex items-center justify-center hover:bg-green-500 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#17331E] flex items-center justify-center hover:bg-green-500 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#17331E] flex items-center justify-center hover:bg-green-500 transition"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-green-900 mt-12 pt-6 text-center text-gray-400">
          FloraVision © All Rights Reserved
        </div>

      </div>
    </footer>
  );
}