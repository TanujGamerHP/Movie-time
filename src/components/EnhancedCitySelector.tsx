import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search, Navigation, Loader2 } from "lucide-react";
import { findNearestCity, theatersByCity } from "@/data/theaterData";
import { useToast } from "@/hooks/use-toast";

interface EnhancedCitySelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCity: string;
  onCitySelect: (city: string) => void;
}

const popularCities = [
  { name: "Mumbai", icon: "🏙️" },
  { name: "Delhi-NCR", icon: "🏛️" },
  { name: "Bangalore", icon: "🌆" },
  { name: "Hyderabad", icon: "🕌" },
  { name: "Chandigarh", icon: "🌳" },
  { name: "Ahmedabad", icon: "🏰" },
  { name: "Pune", icon: "🎓" },
  { name: "Chennai", icon: "🏖️" },
  { name: "Kolkata", icon: "🎭" },
  { name: "Kochi", icon: "⛵" },
];

// Get all cities from theater data
const allCities = Object.keys(theatersByCity);
const otherCities = allCities.filter(
  city => !popularCities.some(pc => pc.name === city)
);

export const EnhancedCitySelector = ({
  open,
  onOpenChange,
  selectedCity,
  onCitySelect,
}: EnhancedCitySelectorProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDetecting, setIsDetecting] = useState(false);
  const { toast } = useToast();

  const filteredCities = popularCities.filter((city) =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOtherCities = otherCities.filter((city) =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Location not supported",
        description: "Your browser doesn't support location detection.",
        variant: "destructive",
      });
      return;
    }

    setIsDetecting(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const detectedCity = findNearestCity(latitude, longitude);
        
        onCitySelect(detectedCity);
        setIsDetecting(false);
        onOpenChange(false);
        
        toast({
          title: "Location detected!",
          description: `Your nearest city is ${detectedCity}`,
        });
      },
      (error) => {
        setIsDetecting(false);
        let errorMessage = "Unable to detect your location.";
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Please allow location access to detect your city.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
        }
        
        toast({
          title: "Location detection failed",
          description: errorMessage,
          variant: "destructive",
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes cache
      }
    );
  };

  // Auto-detect location on first load if no city is selected
  useEffect(() => {
    if (open && selectedCity === "Mumbai" && !localStorage.getItem("cityAutoDetected")) {
      // Only auto-detect once
      localStorage.setItem("cityAutoDetected", "true");
    }
  }, [open, selectedCity]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl">Select Your City</DialogTitle>
        </DialogHeader>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for your city"
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Detect Location Button */}
        <Button
          variant="outline"
          onClick={handleDetectLocation}
          disabled={isDetecting}
          className="w-full justify-start gap-2"
        >
          {isDetecting ? (
            <Loader2 className="h-4 w-4 text-primary animate-spin" />
          ) : (
            <Navigation className="h-4 w-4 text-primary" />
          )}
          {isDetecting ? "Detecting your location..." : "Detect my location"}
        </Button>

        <div className="flex-1 overflow-y-auto space-y-6">
          {/* Popular Cities */}
          {filteredCities.length > 0 && (
            <div>
              <h3 className="font-semibold mb-4 text-muted-foreground text-sm">
                POPULAR CITIES
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {filteredCities.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => {
                      onCitySelect(city.name);
                      onOpenChange(false);
                    }}
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border transition-smooth hover:border-primary hover:bg-secondary ${
                      selectedCity === city.name
                        ? "border-primary bg-secondary"
                        : "border-border"
                    }`}
                  >
                    <span className="text-3xl">{city.icon}</span>
                    <span className="text-sm font-medium text-center">
                      {city.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Other Cities */}
          {filteredOtherCities.length > 0 && (
            <div>
              <h3 className="font-semibold mb-4 text-muted-foreground text-sm">
                OTHER CITIES ({filteredOtherCities.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {filteredOtherCities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      onCitySelect(city);
                      onOpenChange(false);
                    }}
                    className={`p-3 text-sm rounded-lg border transition-smooth hover:border-primary hover:bg-secondary text-left ${
                      selectedCity === city
                        ? "border-primary bg-secondary"
                        : "border-border"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredCities.length === 0 && filteredOtherCities.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No cities found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
