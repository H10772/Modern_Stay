
import ApartmentCard, { ApartmentProps } from "@/components/ApartmentCard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface ApartmentGridProps {
  filteredApartments: ApartmentProps[];
  resetFilters: () => void;
}

export default function ApartmentGrid({ 
  filteredApartments,
  resetFilters
}: ApartmentGridProps) {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        {filteredApartments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApartments.map((apartment, index) => (
              <div key={apartment.id} className="animate-fade-in" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                <ApartmentCard apartment={apartment} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 animate-fade-in">
            <h3 className="text-xl font-semibold mb-2">{t.apartments.filters.noMatch}</h3>
            <p className="text-muted-foreground mb-6">{t.apartments.filters.adjustFilters}</p>
            <Button 
              variant="outline" 
              onClick={resetFilters}
            >
              {t.apartments.filters.resetFilters}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
