import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Car, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {


  return (
    <>
      {/* Promo Bar */}
      <div className="bg-[#000] text-white py-2 text-center text-sm font-medium mt-2 mb-2 rounded-xl">
        Call us to get 30% off on all rentals
      </div>
    </>
  );
};

export default Header;
