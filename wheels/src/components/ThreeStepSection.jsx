import React from "react";

const steps = [
  {
    number: "01",
    title: "Choose your car",
    description:
      "Browse our wide selection of vehicles, from compact Sedans to spacious SUVs. Pick the perfect ride that suits your needs.",
  },
  {
    number: "02",
    title: "Book online",
    description:
      "Reserve your car in just a few clicks with our user-friendly booking system. Select your dates, and locations, and confirm your reservation instantly.",
  },
  {
    number: "03",
    title: "Pick up & drive",
    description:
      "Grab your keys from a nearby pickup point or have the car dropped off at your doorstep — your ride, your way.",
  },
];

const ThreeStepSection = () => {
  return (
    <section className="w-full bg-white py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-sm">
        {/* Left Video Section */}
        <div className="relative h-96 md:h-auto">
          <video
            src="https://cdn.prod.website-files.com/684bae26bf7fe7fba4db7add/684bae27bf7fe7fba4db7be3_video-transcode.mp4"
            autoPlay
            loop
            muted
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" /> {/* Optional overlay */}
        </div>

        {/* Right Content */}
        <div className="bg-[#0f0f0f] text-white p-10 md:p-14 flex flex-col justify-center">
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-10">
            Rent your car in 3 easy steps
          </h2>

          <div className="space-y-10">
            {steps.map((step) => (
              <div key={step.number} className="flex items-start gap-5">
                {/* Number Circle */}
                <div className="flex-shrink-0">
                  <div className="bg-yellow-500 text-black font-semibold rounded-full h-12 w-12 flex items-center justify-center text-lg">
                    {step.number}
                  </div>
                </div>

                {/* Step Content */}
                <div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThreeStepSection;
