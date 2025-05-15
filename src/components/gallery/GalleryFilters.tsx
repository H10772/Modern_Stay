
import { cn } from "@/lib/utils";
import { FilterCategories, GalleryTranslations } from "./types";

interface GalleryFiltersProps {
  translations: GalleryTranslations;
  activeFilter: string;
  onFilterChange: (category: string) => void;
}

export default function GalleryFilters({ 
  translations, 
  activeFilter, 
  onFilterChange 
}: GalleryFiltersProps) {
  const filterCategories: FilterCategories[] = ["all", "exterior", "rooms", "amenities"];
  
  return (
    <section className="py-8">
      <div className="container">
        <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in">
          {filterCategories.map((category) => (
            <button
              key={category}
              onClick={() => onFilterChange(category)}
              className={cn(
                "px-6 py-2 rounded-full transition-all",
                activeFilter === category
                  ? "bg-primary text-white shadow-lg"
                  : "bg-card hover:bg-muted"
              )}
            >
              {category === "all" 
                ? translations.filters.all 
                : category === "exterior" 
                  ? translations.filters.exterior 
                  : category === "rooms" 
                    ? translations.filters.rooms 
                    : translations.filters.amenities}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
