import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CarCard from "@/components/CarCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ThreeStepSection from "@/components/ThreeStepSection";

const featuredCars = [
  {
    name: "2012 Chevrolet Camaro",
    price: 625,
    originalPrice: 880,
    year: 2012,
    passengers: 4,
    fuelType: "Gas",
    transmission: "Auto",
    imageUrl: "https://desiwheels.com/wp-content/uploads/2025/08/WhatsApp_Image_2025-08-28_at_11.55.32_AM-removebg-preview.png",
  },
  {
    name: "2019 Honda Accord",
    price: 550,
    year: 2019,
    passengers: 5,
    fuelType: "Gas",
    transmission: "Auto",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpMogxe4O9jVtuDF0E5gxCQHbXqcZmrE4Gcg&s",
  },
  {
    name: "2020 Toyota Camry",
    price: 575,
    year: 2020,
    passengers: 5,
    fuelType: "Gas",
    transmission: "Auto",
    imageUrl: "https://images.hgmsites.net/lrg/2020-toyota-camry-se-auto-natl-angular-front-exterior-view_100744508_l.jpg",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col mr-3 ml-3">
      <Header />
      <main className="flex-1">
        <Hero />

        <Features />

        
        {/* Featured Cars Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 justify-between flex">
              <h2 className="text-4xl font-semibold text-muted-black mb-4">Our Rental Car Collection</h2>
              <Link to="/cars">
                <Button className="border border-primary text-primary text-black text-sm bg-orange-500"  size="lg">
                  View All Vehicles
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCars.map((car, index) => (
                <CarCard key={index} {...car} />
              ))}
            </div>
          </div>
        </section>

        <ThreeStepSection />
       
      </main>

      <Footer />
    </div>
  );
};

export default Index;
