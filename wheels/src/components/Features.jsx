import { Car, CalendarCheck2, Tag, Headphones } from "lucide-react";

const features = [
  {
    icon: Car,
    title: "Free Airport Pickup/Drop-off",
    description:
      "Enjoy the convenience of complimentary airport transfers anytime, day or night.",
  },
  {
    icon: CalendarCheck2,
    title: "Easy online booking",
    description:
      "Book your car in minutes with our user-friendly online platform. Fast, simple, and convenient!",
  },
  {
    icon: Tag,
    title: "Affordable pricing",
    description:
      "Enjoy competitive rates with no hidden fees. Rent the perfect car without breaking the bank.",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    description:
      "We’re here to assist you anytime, anywhere. Drive with peace of mind knowing help is just a call away.",
  },
];

const Features = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-semibold text-black leading-tight mb-16">
          Unbeatable Rates, Reliable Rides, With <br /> You Every Mile.
        </h2>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <Icon className="w-14 h-14 text-black mb-6" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold text-black mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed max-w-xs mx-auto">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
