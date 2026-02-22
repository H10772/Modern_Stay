
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Apartments", path: "/apartments" },
    { name: "Amenities", path: "/amenities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);
  
  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300",
        scrolled 
          ? "bg-white dark:bg-gray-900 shadow-lg" 
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto">
        <nav className={cn(
          "transition-all duration-300",
          scrolled ? "py-3" : "py-4"
        )}>
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className={cn(
              "text-2xl font-bold transition-colors",
              scrolled 
                ? "text-primary hover:text-primary/80" 
                : "text-white hover:text-white/80"
            )}>
              MareSereno
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center space-x-8">
              {navLinks.map(link => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className={cn(
                      "font-medium transition-colors",
                      scrolled 
                        ? "text-foreground hover:text-primary" 
                        : "text-white hover:text-white/80"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <Button asChild className="btn-primary">
                <Link to="/booking">Book Now</Link>
              </Button>
            </div>

            {/* Mobile Actions */}
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className={cn(
                  "rounded-full",
                  !scrolled && "text-white hover:bg-white/10"
                )}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-[90] bg-black/50 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div 
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[95] w-3/4 max-w-sm bg-background shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full p-6">
          {/* Close Button */}
          <div className="flex justify-end mb-8">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setMobileMenuOpen(false)} 
              className="rounded-full"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          {/* Mobile Links */}
          <ul className="space-y-6 flex-1">
            {navLinks.map(link => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          {/* Mobile Book Button */}
          <Button asChild className="w-full btn-primary mt-6">
            <Link to="/booking" onClick={() => setMobileMenuOpen(false)}>
              Book Now
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
