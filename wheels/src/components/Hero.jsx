import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero-desert.jpg";
import { Link, useLocation } from "react-router-dom";
import { Car, Menu, X } from "lucide-react";
import { useState } from "react";

const Hero = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Cars", path: "/cars" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <section className="relative h-[100vh] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center rounded-lg"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 relative z-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-decoration-none">
            <Car className="h-10 w-10 text-warning" />
            <h2 className="font-bold text-light ">DesiWheels</h2>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 bg-dark px-6 py-4 rounded-xl shadow-md">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium transition-colors text-decoration-none ${
                  isActive(link.path)
                    ? "text-warning"
                    : "text-gray-200 hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-200"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </header>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg rounded-xl mt-2 p-4 absolute right-6 top-20 z-20 w-[200px]">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block font-medium ${
                    isActive(link.path)
                      ? "text-primary"
                      : "text-gray-700 hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-primary text-white hover:bg-primary/90">
                  Book Now
                </Button>
              </Link>
            </nav>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 "  style={{borderRadius: '15px'}}/>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 py-20 relative z-10 ">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-4xl lg:text-6xl font-semibold italic text-white mb-6 leading-tight pl-2">
            Arizona's Best Deals on Long-Term Rentals
          </h1>

          <Button
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold  group"
            asChild
          >
            <a href="tel:+14802007351" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Call +1 (480) 200-7351
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
