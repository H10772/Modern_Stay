
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import GalleryLayout from "@/components/gallery/GalleryLayout";
import GalleryHeader from "@/components/gallery/GalleryHeader";
import GalleryFilters from "@/components/gallery/GalleryFilters";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import Lightbox from "@/components/gallery/Lightbox";
import { galleryImages } from "@/components/gallery/GalleryData";
import { GalleryImage, GalleryTranslations } from "@/components/gallery/types";

export default function Gallery() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filteredImages, setFilteredImages] = useState<GalleryImage[]>(galleryImages);
  const [activeFilter, setActiveFilter] = useState("all");
  
  // Create fallback translations object to prevent errors
  const translations: GalleryTranslations = {
    title: t.gallery?.title || "Photo Gallery",
    subtitle: t.gallery?.subtitle || "Discover the beauty of Marcerino",
    filters: {
      all: t.gallery?.filters?.all || "All",
      exterior: t.gallery?.filters?.exterior || "Exterior",
      rooms: t.gallery?.filters?.rooms || "Rooms",
      amenities: t.gallery?.filters?.amenities || "Amenities"
    }
  };
  
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);
  
  // Filter gallery images by category
  const filterGallery = (category: string) => {
    setActiveFilter(category);
    
    if (category === "all") {
      setFilteredImages(galleryImages);
    } else {
      setFilteredImages(galleryImages.filter(img => img.category === category));
    }
  };
  
  // Handle lightbox navigation
  const navigateGallery = (direction: "prev" | "next") => {
    if (selectedImage === null) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
    let newIndex;
    
    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedImage(filteredImages[newIndex].id);
  };
  
  // Handle keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      
      if (e.key === "Escape") {
        setSelectedImage(null);
      } else if (e.key === "ArrowLeft") {
        navigateGallery("prev");
      } else if (e.key === "ArrowRight") {
        navigateGallery("next");
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, filteredImages]);
  
  return (
    <GalleryLayout>
      <GalleryHeader translations={translations} />
      <GalleryFilters 
        translations={translations} 
        activeFilter={activeFilter} 
        onFilterChange={filterGallery} 
      />
      <GalleryGrid 
        images={filteredImages} 
        onImageClick={setSelectedImage} 
      />
      <Lightbox
        selectedImage={selectedImage}
        images={filteredImages}
        onClose={() => setSelectedImage(null)}
        onNavigate={navigateGallery}
      />
    </GalleryLayout>
  );
}
