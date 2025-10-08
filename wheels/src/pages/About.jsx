import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const values = [
    "Customer-first service approach",
    "Transparent pricing with no hidden fees",
    "Well-maintained and reliable vehicles",
    "Flexible rental terms for your convenience",
    "Commitment to safety and quality",
  ];

  return (
    <div className="min-h-screen flex flex-col ml-3 mr-3">
      <Header />

      <div className="flex-1 relative">
        {/* 🔙 Back Arrow Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-2 text-gray-700 hover:text-primary transition"
        >
          <ArrowLeft className="w-6 h-6" />
          <span className="font-medium">Back</span>
        </button>

        {/* Hero Section */}
        <section className="bg-white text-secondary-foreground py-20">
          <div className="container mx-auto px-4 text-center text-black">
            <h1 className="text-5xl font-bold mb-6">About Desi Wheels</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Arizona's trusted partner for affordable, reliable long-term car rentals
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center">Our Story</h2>

              <Card className="mb-8 mt-2">
                <CardContent className="p-8">
                  <p className="text-lg mb-6">
                    Founded in Arizona, Desi Wheels was born from a simple mission: to provide
                    affordable, reliable long-term car rentals without the hassle. We understand
                    that whether you're relocating, need a temporary vehicle, or simply want a
                    cost-effective transportation solution, you deserve quality service and
                    competitive rates.
                  </p>

                  <p className="text-lg mb-6">
                    Over the years, we've built our reputation on transparency, customer service,
                    and maintaining a fleet of well-kept vehicles. From free airport pickups to
                    24/7 support, we go the extra mile to ensure your rental experience is smooth
                    and stress-free.
                  </p>

                  <p className="text-lg">
                    Our team is dedicated to serving the Arizona community with integrity and
                    excellence. When you rent with Desi Wheels, you're not just getting a car—
                    you're getting a partner committed to your journey.
                  </p>
                </CardContent>
              </Card>

              <h3 className="text-3xl font-bold mb-6 text-center">Our Values</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <Card key={index}>
                    <CardContent className="p-6 flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <span className="text-lg">{value}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default About;
