import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Users, Settings, Briefcase, ArrowUpRight, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const allCars = [
  {
    name: "2017 BMW 320i",
    price: 700,
    originalPrice: 920,
    seats: 5,
    transmission: "Automatic",
    luggage: 2,
    imageUrl:
      "https://desiwheels.com/wp-content/uploads/2025/08/WhatsApp_Image_2025-08-28_at_11.55.32_AM-removebg-preview.png",
  },
  {
    name: "2016 Chevrolet Tahoe",
    price: 750,
    originalPrice: 1050,
    seats: 8,
    transmission: "Automatic",
    luggage: 2,
    imageUrl:
      "https://desiwheels.com/wp-content/uploads/2025/08/WhatsApp_Image_2025-08-28_at_12.37.57_PM-removebg-preview.png",
  },
  {
    name: "2017 Hyundai Tucson",
    price: 670,
    originalPrice: 890,
    seats: 5,
    transmission: "Automatic",
    luggage: 2,
    imageUrl:
      "https://desiwheels.com/wp-content/uploads/2025/08/WhatsApp_Image_2025-08-28_at_10.45.59_AM-removebg-preview.png",
  },
];

const Cars = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col ml-3 mr-3 bg-white text-black">
      <Header />

      <div className="flex-1 relative">
        {/* 🔙 Back Arrow Button (same as About.jsx) */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-2 text-gray-700 hover:text-primary transition"
        >
          <ArrowLeft className="w-6 h-6" />
          <span className="font-medium">Back</span>
        </button>

        <main className="py-16 px-4 md:px-10 max-w-7xl mx-auto w-full">
          {/* Section Title */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <h2 className="text-4xl md:text-5xl font-semibold">
              Our rental car collection
            </h2>
            <button className="mt-6 md:mt-0 bg-yellow-500 hover:bg-yellow-400 text-black font-medium px-6 py-3 rounded-md flex items-center gap-2">
              View all vehicles <ArrowUpRight size={18} />
            </button>
          </div>

          {/* Cars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {allCars.map((car, index) => (
              <div
                key={index}
                className="bg-[#fafafa] rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 p-6"
              >
                {/* Image */}
                <div className="bg-[#f5f5f5] rounded-3xl flex justify-center items-center p-6 mb-6">
                  <img
                    src={car.imageUrl}
                    alt={car.name}
                    className="h-44 object-contain"
                  />
                </div>

                {/* Car Info */}
                <div className="px-2">
                  <h3 className="text-lg font-semibold mb-2">{car.name}</h3>

                  <div className="flex items-baseline gap-2 mb-4">
                    {car.originalPrice && (
                      <span className="text-gray-400 line-through text-lg">
                        ${car.originalPrice}
                      </span>
                    )}
                    <span className="text-2xl font-bold text-black">
                      ${car.price}
                    </span>
                    <span className="text-sm text-gray-600">/Per Month</span>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-300 my-4"></div>

                  {/* Details */}
                  <div className="flex justify-between text-gray-700 text-sm">
                    <div className="flex flex-col items-center">
                      <Users className="h-5 w-5 mb-1" strokeWidth={1.5} />
                      <span className="font-medium">Seat</span>
                      <span>{car.seats}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Settings className="h-5 w-5 mb-1" strokeWidth={1.5} />
                      <span className="font-medium">Gearbox</span>
                      <span>{car.transmission}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Briefcase className="h-5 w-5 mb-1" strokeWidth={1.5} />
                      <span className="font-medium">Luggage</span>
                      <span>{car.luggage} bags</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Cars;
