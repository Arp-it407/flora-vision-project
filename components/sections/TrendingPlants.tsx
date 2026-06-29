import PlantCard from "@/components/ui/PlantCard";
import { trendingPlants } from "@/data/plants";

export default function TrendingPlants() {
  return (
    <section className="container mx-auto px-6 py-20">
      {/* Section Heading */}
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Our Trendy Plants
        </h2>
      </div>

      {/* Plant Cards */}
      <div className="space-y-20">
        <br></br>
        <br></br>
        {trendingPlants.map((plant) => (
          <PlantCard
            key={plant.id}
            variant="trending"
            image={plant.image}
            title={plant.title}
            description={plant.description}
            price={plant.price}
          />
        ))}
      </div>
    </section>
  );
}