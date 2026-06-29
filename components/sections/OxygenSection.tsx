import Image from "next/image";
import Button from "@/components/ui/Button";

export default function OxygenSection() {
  return (
    <section className="container mx-auto px-6 py-24">
      <br></br>
      <br></br>
      

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div className="relative flex justify-center">
          <div className="absolute w-80 h-80 bg-green-600/20 rounded-full blur-3xl">
          <br></br>
          <br></br>
          
          </div>
          
          <br></br>
          <br></br>
          <br></br>
         

          <Image
            src="/images/Plant-o2.png"
            alt="O2 Plant"
            width={420}
            height={300}
            className="relative z-10 object-contain"
          />
        </div>
        

        {/* Right Side */}
        <div>
          <div className="text-center">

          <p className="text-green-400 text-lg font-semibold mb-2">
            Our Best O₂
          </p>
          </div>

          

          <h2 className="text-5xl font-bold leading-tight">
            We Have Small And Best
            <br />
            O₂ Plants Collection’s
          </h2>

          <p className="text-gray-300 leading-8 mt-8">
            Oxygen-producing plants, often referred to as O₂ plants,
            release oxygen through photosynthesis while helping improve
            indoor air quality.

            <br />
            <br />

            Many plants also filter pollutants such as formaldehyde,
            benzene, and trichloroethylene, creating a healthier and
            fresher environment.
          </p>

          <div className="mt-10">
            <Button>Explore</Button>
          </div>

          <p className="text-gray-400 mt-10 text-lg">
            01<span className="text-green-400">/04</span>
          </p>

        </div>

      </div>
    </section>
  );
}