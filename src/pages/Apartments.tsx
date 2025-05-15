
import { useState, useEffect } from "react";
import ApartmentLayout from "@/components/apartment/ApartmentLayout";
import ApartmentHeader from "@/components/apartment/ApartmentHeader";
import ApartmentFilters from "@/components/apartment/ApartmentFilters";
import ApartmentGrid from "@/components/apartment/ApartmentGrid";
import { allApartments, getUniqueLocations } from "@/components/apartment/ApartmentData";
import { ApartmentProps } from "@/components/ApartmentCard";

export default function Apartments() {
  const [filteredApartments, setFilteredApartments] = useState<ApartmentProps[]>(allApartments);
  const [capacityFilter, setCapacityFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<number[]>([100, 350]);
  
  // Get unique locations for filter
  const locations = getUniqueLocations();
  
  // Apply filters
  useEffect(() => {
    let result = allApartments;
    
    // Filter by capacity
    if (capacityFilter !== "all") {
      const capacity = parseInt(capacityFilter);
      result = result.filter(apt => apt.capacity >= capacity);
    }
    
    // Filter by location
    if (locationFilter !== "all") {
      result = result.filter(apt => apt.location === locationFilter);
    }
    
    // Filter by price range
    result = result.filter(apt => apt.price >= priceRange[0] && apt.price <= priceRange[1]);
    
    setFilteredApartments(result);
  }, [capacityFilter, locationFilter, priceRange]);
  
  const resetFilters = () => {
    setCapacityFilter("all");
    setLocationFilter("all");
    setPriceRange([100, 350]);
  };
  
  return (
    <ApartmentLayout>
      <ApartmentHeader />
      <ApartmentFilters 
        allApartments={allApartments}
        filteredApartments={filteredApartments}
        capacityFilter={capacityFilter}
        setCapacityFilter={setCapacityFilter}
        locationFilter={locationFilter}
        setLocationFilter={setLocationFilter}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        locations={locations}
      />
      <ApartmentGrid 
        filteredApartments={filteredApartments}
        resetFilters={resetFilters}
      />
    </ApartmentLayout>
  );
}
