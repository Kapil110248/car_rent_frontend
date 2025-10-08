import { Link, useLocation } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const location = useLocation();

  const pages = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Cars", path: "/cars" },
    { name: "Contact", path: "/contact" },
    { name: "FAQ’s", path: "/faqs" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <footer className="bg-[#0f0f0f] rounded-2xl text-white py-12 mt-10 mb-3">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* Left Section */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-yellow-500 p-2 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="black"
                className="w-5 h-5"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold">Desi Wheels</h2>
          </div>

          <h3 className="text-lg font-medium mb-3">
            Subscribe to our newsletter
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-4 py-3 bg-[#1b1b1b] rounded-md text-white placeholder-gray-400 focus:outline-none w-full sm:w-auto flex-1"
            />
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-medium px-6 py-3 rounded-md">
              Subscribe!
            </button>
          </div>
        </div>

        {/* Pages Section */}
        <div className="lg:ml-20">
          <h3 className="text-xl font-semibold mb-6">Pages</h3>
          <ul className="space-y-3 text-gray-300">
            {pages.map((page) => (
              <li key={page.name}>
                <Link
                  to={page.path}
                  className={`no-underline ${
                    isActive(page.path)
                      ? "text-yellow-500 font-medium"
                      : "text-white hover:text-yellow-500"
                  }`}
                >
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 mt-12"></div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
        <div className="flex gap-6 mb-3 sm:mb-0">
          <Link
            to="/terms"
            className={`no-underline ${
              location.pathname === "/terms"
                ? "text-yellow-500"
                : "text-white hover:text-yellow-500"
            }`}
          >
            Terms & Conditions
          </Link>
          <Link
            to="/privacy"
            className={`no-underline ${
              location.pathname === "/privacy"
                ? "text-yellow-500"
                : "text-white hover:text-yellow-500"
            }`}
          >
            Privacy Policy
          </Link>
        </div>

        <div className="flex gap-5 text-gray-400">
          <a
            href="#"
            aria-label="Facebook"
            className="text-white no-underline hover:text-yellow-500"
          >
            <Facebook size={20} />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-white no-underline hover:text-yellow-500"
          >
            <Instagram size={20} />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-white no-underline hover:text-yellow-500"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="text-white no-underline hover:text-yellow-500"
          >
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
