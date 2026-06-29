import Image from "next/image";
import { FaStar } from "react-icons/fa";

interface ReviewCardProps {
  image: string;
  name: string;
  review: string;
  rating: number;
}

export default function ReviewCard({
  image,
  name,
  review,
  rating,
}: ReviewCardProps) {
  return (
    <div className="bg-[#17331E] rounded-3xl p-6 hover:shadow-2xl transition duration-300">
      {/* User */}
      <div className="flex items-center gap-4">
        <Image
          src={image}
          alt={name}
          width={60}
          height={60}
          className="rounded-full object-cover"
        />

        <div>
          <h3 className="text-lg font-semibold">{name}</h3>

          <div className="flex mt-1">
            {Array.from({ length: rating }).map((_, index) => (
              <FaStar
                key={index}
                className="text-yellow-400 text-sm"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Review */}
      <p className="mt-6 text-gray-300 leading-7">
        {review}
      </p>
    </div>
  );
}