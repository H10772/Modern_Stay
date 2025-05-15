
import { Dispatch, SetStateAction } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useLanguage } from "@/contexts/LanguageContext";
import { ApartmentProps } from "@/components/ApartmentCard";

interface ApartmentFiltersProps {
  allApartments: ApartmentProps[];
  filteredApartments: ApartmentProps[];
  capacityFilter: string;
  setCapacityFilter: Dispatch<SetStateAction<string>>;
  locationFilter: string;
  setLocationFilter: Dispatch<SetStateAction<string>>;
  priceRange: number[];
  setPriceRange: Dispatch<SetStateAction<number[]>>;
  locations: string[];
}

export default function ApartmentFilters({
  allApartments,
  filteredApartments,
  capacityFilter,
  setCapacityFilter,
  locationFilter,
  setLocationFilter,
  priceRange,
  setPriceRange,
  locations
}: ApartmentFiltersProps) {
  const { t } = useLanguage();
  
  const resetFilters = () => {
    setCapacityFilter("all");
    setLocationFilter("all");
    setPriceRange([100, 350]);
  };
  
  return (
    <section className="py-8 border-b">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
          {/* Capacity Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t.apartments.filters.guests}
            </label>
            <Select value={capacityFilter} onValueChange={setCapacityFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t.apartments.filters.guests} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.apartments.filters.anyGuests}</SelectItem>
                <SelectItem value="1">{t.apartments.filters.onePlus}</SelectItem>
                <SelectItem value="2">{t.apartments.filters.twoPlus}</SelectItem>
                <SelectItem value="3">{t.apartments.filters.threePlus}</SelectItem>
                <SelectItem value="4">{t.apartments.filters.fourPlus}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Location Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t.apartments.filters.location}
            </label>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t.apartments.filters.location} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.apartments.filters.allLocations}</SelectItem>
                {locations.filter(loc => loc !== "all").map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Price Range Filter */}
          <div>
            <label className="block text-sm font-medium mb-2">
              {t.apartments.filters.priceRange}: ${priceRange[0]} - ${priceRange[1]}
            </label>
            <Slider
              defaultValue={[100, 350]}
              min={100}
              max={350}
              step={10}
              value={priceRange}
              onValueChange={setPriceRange}
              className="my-4"
            />
          </div>
        </div>
        
        <div className="flex justify-between items-center mt-6 animate-fade-in [animation-delay:200ms]">
          <p className="text-muted-foreground">
            {t.apartments.filters.showing} {filteredApartments.length} {t.apartments.filters.of} {allApartments.length} {t.apartments.filters.accommodations}
          </p>
          <Button 
            variant="outline" 
            onClick={resetFilters}
          >
            {t.apartments.filters.resetFilters}
          </Button>
        </div>
      </div>
    </section>
  );
}
