import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Fuel, Gauge } from "lucide-react";
import { Link } from "react-router-dom";

const CarCard = ({
  name,
  price,
  originalPrice,
  year,
  passengers,
  fuelType,
  transmission,
  imageUrl,
}) => {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group bg-gray-100 border-none">
      <div className="h-48 flex items-center justify-center relative overflow-hidden">
        <div className="text-6xl group-hover:scale-110 transition-transform duration-300"></div>

        <img
          src={imageUrl}
          alt={name}
          className="object-contain h-full w-auto group-hover:scale-105 transition-transform duration-500"
        />

        {originalPrice && (
          <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">
            Save ${originalPrice - price}
          </Badge>
        )}
      </div>

      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground mb-4">{year}</p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{passengers}</span>
          </div>
          <div className="flex items-center gap-1">
            <Fuel className="h-4 w-4" />
            <span>{fuelType}</span>
          </div>
          <div className="flex items-center gap-1">
            <Gauge className="h-4 w-4" />
            <span>{transmission}</span>
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-4">
          {originalPrice && (
            <span className="text-lg text-muted-foreground line-through">
              ${originalPrice}
            </span>
          )}
          <span className="text-3xl font-bold text-primary">${price}</span>
          <span className="text-muted-foreground">/month</span>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Link to="/contact">
          <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-colors">
            Book Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default CarCard;
