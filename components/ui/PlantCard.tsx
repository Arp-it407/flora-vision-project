import Image from "next/image";

interface PlantCardProps {
  variant: "trending" | "grid";
  image: string;
  title: string;
  description: string;
  price: number;
}

export default function PlantCard({
  variant,
  image,
  title,
  description,
  price,
}: PlantCardProps) {
  if (variant === "trending") {
    return (
      <div className="bg-[#17331E] rounded-3xl p-6 flex items-center justify-between shadow-lg hover:scale-[1.02] transition duration-300">
        <div className="max-w-xs">
          <br></br>
          <br></br>
          <p className="text-lg font-semibold">{title}</p>

          <p className="text-sm text-gray-300 mt-3 leading-6">
            {description}
          </p>

          <h3 className="text-2xl font-bold mt-6">
            Rs. {price}/-
          </h3>

          <button className="mt-5 border border-green-400 px-6 py-2 rounded-full hover:bg-green-500 transition">
            Explore
          </button>
        </div>

        <Image
          src={image}
          alt={title}
          width={180}
          height={180}
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <div className="bg-[#17331E] rounded-2xl p-5 hover:scale-105 transition duration-300 shadow-lg">
      <div className="flex justify-center">
        <Image
          src={image}
          alt={title}
          width={140}
          height={140}
          className="object-contain h-36"
        />
      </div>

      <h3 className="mt-4 text-lg font-semibold">
        {title}
      </h3>

      <p className="text-sm text-gray-300 mt-2 leading-6 line-clamp-3">
        {description}
      </p>

      <div className="flex items-center justify-between mt-5">
        <span className="text-green-400 font-bold">
          Rs. {price}/-
        </span>

        <button className="border border-green-400 px-4 py-2 rounded-full hover:bg-green-500 transition">
          Explore
        </button>
      </div>
    </div>
  );
}