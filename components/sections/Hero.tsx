import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div>
          <h1 className="text-6xl font-bold leading-tight">
            Earth's Exhale<br />
            
          </h1>

          <p className="text-gray-300 mt-8 text-lg leading-8">
            Earth Exhale symbolizes the purity and vitality of the Earth's
            natural environment and its essential role in sustaining life.
          </p>

          <div className="flex gap-4 mt-10">
            <button className="bg-green-500 px-8 py-4 rounded-full hover:bg-green-600 transition">
              Buy Now
            </button>

            <button className="border border-green-500 px-8 py-4 rounded-full hover:bg-green-500 transition">
              Live Demo
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <Image
            src="/images/hero.png"
            alt="Hero Plant"
            width={450}
            height={550}
            priority
          />
        </div>
      </div>
    </section>
  );
}