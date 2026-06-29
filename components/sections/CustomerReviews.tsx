import ReviewCard from "@/components/ui/ReviewCard";
import { reviews } from "@/data/reviews";

export default function CustomerReviews() {
  return (
    <section className="container mx-auto px-6 py-24">
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          Customer Review
        </h2>
        <br></br>
        <br></br>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            image={review.image}
            name={review.name}
            review={review.review}
            rating={review.rating}
          />
        ))}
      </div>
    </section>
  );
}