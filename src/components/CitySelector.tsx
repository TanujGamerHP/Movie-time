import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnhancedCitySelector } from "./EnhancedCitySelector";
import { useCity } from "@/contexts/CityContext";

export const CitySelector = () => {
  const { selectedCity, setSelectedCity } = useCity();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        className="gap-2"
        onClick={() => setIsOpen(true)}
      >
        <MapPin className="h-4 w-4" />
        <span className="hidden md:inline">{selectedCity}</span>
        <ChevronDown className="h-4 w-4" />
      </Button>

      <EnhancedCitySelector
        open={isOpen}
        onOpenChange={setIsOpen}
        selectedCity={selectedCity}
        onCitySelect={setSelectedCity}
      />
    </>
  );
};
