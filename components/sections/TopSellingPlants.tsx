import PlantCard from "@/components/ui/PlantCard";
import { topSellingPlants } from "@/data/plants";

export default function TopSellingPlants() {
  return (
    <section className="container mx-auto px-6 pt-28 pb-24">
      {/* Section Title */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Our Top Selling Plants
        </h2>
        <br></br>
        <br></br>
      </div>

      {/* Plants Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {topSellingPlants.map((plant) => (
          <PlantCard
            key={plant.id}
            variant="grid"
            image={plant.image}
            title={plant.name}
            description={plant.description}
            price={plant.price}
          />
        ))}
      </div>
    </section>
  );
}