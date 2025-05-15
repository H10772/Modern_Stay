
export type FilterCategories = "all" | "exterior" | "rooms" | "amenities";

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

export interface GalleryTranslations {
  title: string;
  subtitle: string;
  filters: {
    all: string;
    exterior: string;
    rooms: string;
    amenities: string;
  }
}
