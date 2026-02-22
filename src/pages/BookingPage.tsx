
import { useEffect, useState } from "react";
import { format, addDays, differenceInDays } from "date-fns";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CalendarIcon, Users, CreditCard, Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApartmentProps } from "@/components/ApartmentCard";

// Sample apartments data
const apartmentsData: ApartmentProps[] = [
  {
    id: "1",
    name: "Deluxe Sea View Suite",
    description: "Luxurious suite with panoramic sea views, modern amenities, and a private balcony.",
    price: 180,
    capacity: 2,
    size: 45,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
    location: "Beachfront",
    features: ["Wi-Fi", "Kitchen", "Bathroom", "Air Conditioning", "TV", "Balcony"]
  },
  {
    id: "2",
    name: "Premium Family Apartment",
    description: "Spacious apartment ideal for families, with full kitchen and stunning coastal views.",
    price: 250,
    capacity: 4,
    size: 75,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    location: "Second row",
    features: ["Wi-Fi", "Kitchen", "Bathroom", "Air Conditioning", "TV", "Washing Machine"]
  },
  {
    id: "3",
    name: "Executive Beach Studio",
    description: "Elegant studio with direct beach access, modern design, and premium finishes.",
    price: 150,
    capacity: 2,
    size: 35,
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&h=600&fit=crop",
    location: "Beachfront",
    features: ["Wi-Fi", "Kitchenette", "Bathroom", "Air Conditioning", "TV"]
  },
];

export default function BookingPage() {
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>(addDays(new Date(), 7));
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [selectedApartment, setSelectedApartment] = useState<ApartmentProps | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    country: "",
    paymentMethod: "credit-card",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    specialRequests: "",
    identityDocument: null as File | null
  });
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);
  
  // Calculate nights and total price
  const nightsCount = startDate && endDate ? differenceInDays(endDate, startDate) : 0;
  const totalPrice = selectedApartment ? selectedApartment.price * nightsCount : 0;
  
  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let { name, value } = e.target;
    
    // Auto-format card number (add spaces every 4 digits)
    if (name === "cardNumber") {
      value = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
      if (value.length > 19) value = value.substring(0, 19); // Max 16 digits + 3 spaces
    }
    
    // Auto-format expiry date (add / after 2 digits)
    if (name === "cardExpiry") {
      value = value.replace(/\D/g, ""); // Remove non-digits
      if (value.length >= 2) {
        value = value.substring(0, 2) + "/" + value.substring(2, 4);
      }
      if (value.length > 5) value = value.substring(0, 5);
    }
    
    // Limit CVC to 4 digits
    if (name === "cardCvc") {
      value = value.replace(/\D/g, ""); // Remove non-digits
      if (value.length > 4) value = value.substring(0, 4);
    }
    
    // Auto-format phone number
    if (name === "phone") {
      // Remove all non-digits
      let digits = value.replace(/\D/g, "");
      
      // If starts with 20, add +
      if (digits.startsWith("20") && digits.length > 2) {
        value = "+" + digits;
      } else if (digits.startsWith("0") && digits.length > 1) {
        // Egyptian local format
        value = digits;
      } else {
        value = digits;
      }
      
      if (value.length > 14) value = value.substring(0, 14); // Max +20 + 10 digits
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear validation error when user makes a change
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // Handle select changes
  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when user makes a change
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!allowedTypes.includes(file.type)) {
        setValidationErrors(prev => ({
          ...prev,
          identityDocument: "Please upload a valid image file (JPEG, PNG, or PDF)"
        }));
        e.target.value = ""; // Clear the input
        return;
      }
      
      if (file.size > maxSize) {
        setValidationErrors(prev => ({
          ...prev,
          identityDocument: "File size must be less than 5MB"
        }));
        e.target.value = ""; // Clear the input
        return;
      }
      
      // Check if file is actually an image by trying to load it
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = new Image();
          img.onload = () => {
            // Image loaded successfully
            setFormData(prev => ({ ...prev, identityDocument: file }));
            setValidationErrors(prev => {
              const newErrors = { ...prev };
              delete newErrors.identityDocument;
              return newErrors;
            });
          };
          img.onerror = () => {
            setValidationErrors(prev => ({
              ...prev,
              identityDocument: "Invalid image file. Please upload a valid image."
            }));
            e.target.value = ""; // Clear the input
          };
          img.src = event.target?.result as string;
        };
        reader.readAsDataURL(file);
      } else {
        // For PDF files, just accept them
        setFormData(prev => ({ ...prev, identityDocument: file }));
        setValidationErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.identityDocument;
          return newErrors;
        });
      }
    }
  };
  
  // Validate guest information
  const validateGuestInfo = () => {
    const errors: Record<string, string> = {};
    
    // First Name validation
    if (!formData.firstName.trim()) {
      errors.firstName = "First name is required";
    } else if (formData.firstName.trim().length < 2) {
      errors.firstName = "First name must be at least 2 characters";
    } else if (!/^[a-zA-Z\s\u0600-\u06FF]+$/.test(formData.firstName)) {
      errors.firstName = "First name can only contain letters";
    }
    
    // Last Name validation
    if (!formData.lastName.trim()) {
      errors.lastName = "Last name is required";
    } else if (formData.lastName.trim().length < 2) {
      errors.lastName = "Last name must be at least 2 characters";
    } else if (!/^[a-zA-Z\s\u0600-\u06FF]+$/.test(formData.lastName)) {
      errors.lastName = "Last name can only contain letters";
    }
    
    // Email validation
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    
    // Phone validation (Egyptian format)
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else {
      const phoneDigits = formData.phone.replace(/[\s\-\(\)]/g, "");
      // Egyptian phone: +20 followed by 10 digits OR just 11 digits starting with 0
      if (!/^(\+20|0020|0)?1[0-9]{9}$/.test(phoneDigits)) {
        errors.phone = "Please enter a valid Egyptian phone number (e.g., +201234567890 or 01234567890)";
      }
    }
    
    // Address validation
    if (!formData.address.trim()) {
      errors.address = "Address is required";
    } else if (formData.address.trim().length < 10) {
      errors.address = "Please enter a complete address (at least 10 characters)";
    }
    
    // City validation
    if (!formData.city.trim()) {
      errors.city = "City is required";
    } else if (formData.city.trim().length < 2) {
      errors.city = "City name must be at least 2 characters";
    } else if (!/^[a-zA-Z\s\u0600-\u06FF]+$/.test(formData.city)) {
      errors.city = "City name can only contain letters";
    }
    
    // Country validation
    if (!formData.country.trim()) {
      errors.country = "Country is required";
    } else if (formData.country.trim().length < 2) {
      errors.country = "Country name must be at least 2 characters";
    } else if (!/^[a-zA-Z\s\u0600-\u06FF]+$/.test(formData.country)) {
      errors.country = "Country name can only contain letters";
    }
    
    return errors;
  };
  
  // Validate payment information
  const validatePaymentInfo = () => {
    const errors: Record<string, string> = {};
    
    if (formData.paymentMethod === "credit-card") {
      // Card Name validation
      if (!formData.cardName.trim()) {
        errors.cardName = "Name on card is required";
      } else if (formData.cardName.trim().length < 3) {
        errors.cardName = "Name must be at least 3 characters";
      } else if (!/^[a-zA-Z\s]+$/.test(formData.cardName)) {
        errors.cardName = "Name can only contain letters";
      }
      
      // Card Number validation
      if (!formData.cardNumber.trim()) {
        errors.cardNumber = "Card number is required";
      } else {
        const cardDigits = formData.cardNumber.replace(/\s/g, "");
        if (!/^\d{16}$/.test(cardDigits)) {
          errors.cardNumber = "Card number must be exactly 16 digits";
        } else {
          // Luhn algorithm check for valid card number
          let sum = 0;
          let isEven = false;
          for (let i = cardDigits.length - 1; i >= 0; i--) {
            let digit = parseInt(cardDigits[i]);
            if (isEven) {
              digit *= 2;
              if (digit > 9) digit -= 9;
            }
            sum += digit;
            isEven = !isEven;
          }
          if (sum % 10 !== 0) {
            errors.cardNumber = "Invalid card number";
          }
        }
      }
      
      // Expiry Date validation
      if (!formData.cardExpiry.trim()) {
        errors.cardExpiry = "Expiry date is required";
      } else if (!/^\d{2}\/\d{2}$/.test(formData.cardExpiry)) {
        errors.cardExpiry = "Expiry date must be in MM/YY format";
      } else {
        const [month, year] = formData.cardExpiry.split("/");
        const monthNum = parseInt(month);
        const yearNum = parseInt("20" + year);
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();
        const currentMonth = currentDate.getMonth() + 1;
        
        if (monthNum < 1 || monthNum > 12) {
          errors.cardExpiry = "Invalid month (must be 01-12)";
        } else if (yearNum < currentYear || (yearNum === currentYear && monthNum < currentMonth)) {
          errors.cardExpiry = "Card has expired";
        } else if (yearNum > currentYear + 20) {
          errors.cardExpiry = "Invalid expiry year";
        }
      }
      
      // CVC validation
      if (!formData.cardCvc.trim()) {
        errors.cardCvc = "CVC is required";
      } else if (!/^\d{3,4}$/.test(formData.cardCvc)) {
        errors.cardCvc = "CVC must be 3 or 4 digits";
      }
    } else if (formData.paymentMethod === "pay-at-property") {
      if (!formData.identityDocument) {
        errors.identityDocument = "Please upload your passport or ID card";
      }
    }
    
    return errors;
  };
  
  // Handle proceeding to confirmation step
  const handleProceedToConfirmation = () => {
    // Validate dates first
    const dateErrors: Record<string, string> = {};
    
    if (!startDate) {
      dateErrors.dates = "Please select a check-in date";
    }
    if (!endDate) {
      dateErrors.dates = "Please select a check-out date";
    }
    if (startDate && endDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (startDate < today) {
        dateErrors.dates = "Check-in date cannot be in the past";
      } else if (endDate <= startDate) {
        dateErrors.dates = "Check-out date must be after check-in date";
      } else if (differenceInDays(endDate, startDate) > 365) {
        dateErrors.dates = "Booking period cannot exceed 365 days";
      } else if (differenceInDays(endDate, startDate) < 1) {
        dateErrors.dates = "Minimum stay is 1 night";
      }
    }
    
    const guestErrors = validateGuestInfo();
    const paymentErrors = validatePaymentInfo();
    const allErrors = { ...dateErrors, ...guestErrors, ...paymentErrors };
    
    if (Object.keys(allErrors).length > 0) {
      setValidationErrors(allErrors);
      
      // Show alert for date errors
      if (dateErrors.dates) {
        alert(dateErrors.dates);
      }
      
      // Scroll to first error
      const firstErrorField = Object.keys(allErrors).find(key => key !== 'dates');
      if (firstErrorField) {
        const element = document.getElementById(firstErrorField);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
      return;
    }
    
    setValidationErrors({});
    setCurrentStep(3);
  };
  
  // Submit booking
  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would send the booking data to a server
    console.log("Booking submitted:", {
      apartment: selectedApartment,
      dates: { startDate, endDate },
      guests: { adults, children },
      customerInfo: formData
    });
    
    // Show confirmation
    setIsBookingConfirmed(true);
    
    // Reset form after booking is confirmed
    setTimeout(() => {
      setCurrentStep(1);
      setSelectedApartment(null);
      setStartDate(new Date());
      setEndDate(addDays(new Date(), 7));
      setAdults("2");
      setChildren("0");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zipCode: "",
        country: "",
        paymentMethod: "credit-card",
        cardName: "",
        cardNumber: "",
        cardExpiry: "",
        cardCvc: "",
        specialRequests: ""
      });
      setIsBookingConfirmed(false);
    }, 5000);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Header Section */}
        <section className="relative py-16 bg-gradient-to-r from-sea-light to-white dark:from-sea-dark dark:to-background overflow-hidden">
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center animate-fade-in">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Book Your Stay
              </h1>
              <p className="text-muted-foreground text-lg">
                Complete your reservation in a few simple steps.
              </p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
            <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-primary/50 blur-3xl" />
            <div className="absolute bottom-10 right-40 w-48 h-48 rounded-full bg-sea-light blur-3xl" />
          </div>
        </section>
        
        {/* Booking Steps */}
        <section className="container py-8">
          <div className="relative animate-fade-in [animation-delay:200ms]">
            <div className="flex justify-between items-center mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex flex-col items-center relative z-10">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors",
                      currentStep >= step
                        ? "bg-primary text-white"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {currentStep > step ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <span>{step}</span>
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      currentStep >= step
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {step === 1 ? "Choose Room" : step === 2 ? "Guest Details" : "Confirmation"}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Progress line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted z-0">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
              />
            </div>
          </div>
          
          {/* Step 1: Choose Room */}
          {currentStep === 1 && (
            <div className="animate-fade-in [animation-delay:300ms]">
              <div className="max-w-4xl mx-auto">
                {/* Date and Guests Selection */}
                <div className="glass-card p-6 mb-8">
                  <h2 className="text-xl font-semibold mb-4">Select Dates and Guests</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Check-in Date */}
                    <div className="space-y-2">
                      <label htmlFor="check-in" className="block text-sm font-medium">
                        Check-in Date
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            id="check-in"
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !startDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {startDate ? format(startDate, "PPP") : <span>Select date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={startDate}
                            onSelect={setStartDate}
                            initialFocus
                            disabled={(date) => date < new Date()}
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    {/* Check-out Date */}
                    <div className="space-y-2">
                      <label htmlFor="check-out" className="block text-sm font-medium">
                        Check-out Date
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            id="check-out"
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !endDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {endDate ? format(endDate, "PPP") : <span>Select date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={endDate}
                            onSelect={setEndDate}
                            initialFocus
                            disabled={(date) => date < (startDate || new Date())}
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    {/* Adults */}
                    <div className="space-y-2">
                      <label htmlFor="adults" className="block text-sm font-medium">
                        Adults
                      </label>
                      <Select value={adults} onValueChange={setAdults}>
                        <SelectTrigger id="adults" className="w-full">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? "Adult" : "Adults"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Children */}
                    <div className="space-y-2">
                      <label htmlFor="children" className="block text-sm font-medium">
                        Children
                      </label>
                      <Select value={children} onValueChange={setChildren}>
                        <SelectTrigger id="children" className="w-full">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {[0, 1, 2, 3, 4].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? "Child" : "Children"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                {/* Apartments Selection */}
                <h2 className="text-xl font-semibold mb-4">Select Your Accommodation</h2>
                <div className="space-y-6">
                  {apartmentsData.map((apartment) => (
                    <div 
                      key={apartment.id}
                      className={cn(
                        "border rounded-xl overflow-hidden transition-all flex flex-col md:flex-row",
                        selectedApartment?.id === apartment.id 
                          ? "border-primary shadow-md" 
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className="md:w-1/3 h-48 md:h-auto relative">
                        <img 
                          src={apartment.image} 
                          alt={apartment.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2">{apartment.name}</h3>
                          <p className="text-muted-foreground mb-4">{apartment.description}</p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            <div className="text-sm bg-muted px-3 py-1 rounded-full">
                              {apartment.capacity} Guests
                            </div>
                            <div className="text-sm bg-muted px-3 py-1 rounded-full">
                              {apartment.size} m²
                            </div>
                            <div className="text-sm bg-muted px-3 py-1 rounded-full">
                              {apartment.location}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div>
                            <span className="text-xl font-bold">${apartment.price}</span>
                            <span className="text-muted-foreground text-sm"> / night</span>
                          </div>
                          <Button 
                            variant={selectedApartment?.id === apartment.id ? "default" : "outline"}
                            className={selectedApartment?.id === apartment.id ? "btn-primary" : ""}
                            onClick={() => setSelectedApartment(apartment)}
                          >
                            {selectedApartment?.id === apartment.id ? (
                              <>
                                <Check className="mr-2 h-4 w-4" />
                                Selected
                              </>
                            ) : (
                              "Select"
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-end mt-8">
                  <Button 
                    className="btn-primary"
                    disabled={!selectedApartment}
                    onClick={() => setCurrentStep(2)}
                  >
                    Continue <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
          
          {/* Step 2: Guest Details */}
          {currentStep === 2 && (
            <div className="animate-fade-in [animation-delay:300ms]">
              <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Guest Information Form */}
                  <div className="md:col-span-2">
                    <h2 className="text-xl font-semibold mb-4">Guest Information</h2>
                    <form className="space-y-6">
                      <div className="glass-card p-6 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">First Name <span className="text-red-500">*</span></Label>
                            <Input 
                              id="firstName" 
                              name="firstName" 
                              value={formData.firstName} 
                              onChange={handleInputChange} 
                              required
                              className={validationErrors.firstName ? "border-red-500" : ""}
                            />
                            {validationErrors.firstName && (
                              <p className="text-sm text-red-500">{validationErrors.firstName}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name <span className="text-red-500">*</span></Label>
                            <Input 
                              id="lastName" 
                              name="lastName" 
                              value={formData.lastName} 
                              onChange={handleInputChange} 
                              required
                              className={validationErrors.lastName ? "border-red-500" : ""}
                            />
                            {validationErrors.lastName && (
                              <p className="text-sm text-red-500">{validationErrors.lastName}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                            <Input 
                              id="email" 
                              name="email" 
                              type="email" 
                              value={formData.email} 
                              onChange={handleInputChange} 
                              required
                              className={validationErrors.email ? "border-red-500" : ""}
                            />
                            {validationErrors.email && (
                              <p className="text-sm text-red-500">{validationErrors.email}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone <span className="text-red-500">*</span></Label>
                            <Input 
                              id="phone" 
                              name="phone" 
                              value={formData.phone} 
                              onChange={handleInputChange} 
                              required
                              className={validationErrors.phone ? "border-red-500" : ""}
                            />
                            {validationErrors.phone && (
                              <p className="text-sm text-red-500">{validationErrors.phone}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="address">Address <span className="text-red-500">*</span></Label>
                          <Input 
                            id="address" 
                            name="address" 
                            value={formData.address} 
                            onChange={handleInputChange} 
                            required
                            className={validationErrors.address ? "border-red-500" : ""}
                          />
                          {validationErrors.address && (
                            <p className="text-sm text-red-500">{validationErrors.address}</p>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="city">City <span className="text-red-500">*</span></Label>
                            <Input 
                              id="city" 
                              name="city" 
                              value={formData.city} 
                              onChange={handleInputChange} 
                              required
                              className={validationErrors.city ? "border-red-500" : ""}
                            />
                            {validationErrors.city && (
                              <p className="text-sm text-red-500">{validationErrors.city}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="zipCode">Zip Code</Label>
                            <Input 
                              id="zipCode" 
                              name="zipCode" 
                              value={formData.zipCode} 
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="country">Country <span className="text-red-500">*</span></Label>
                            <Input 
                              id="country" 
                              name="country" 
                              value={formData.country} 
                              onChange={handleInputChange} 
                              required
                              className={validationErrors.country ? "border-red-500" : ""}
                            />
                            {validationErrors.country && (
                              <p className="text-sm text-red-500">{validationErrors.country}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="specialRequests">Special Requests</Label>
                          <textarea 
                            id="specialRequests" 
                            name="specialRequests" 
                            value={formData.specialRequests} 
                            onChange={handleInputChange}
                            className="w-full h-24 rounded-md border border-input bg-background px-3 py-2 text-sm"
                            placeholder="Any special requests or notes for your stay"
                          />
                        </div>
                      </div>
                      
                      <h2 className="text-xl font-semibold mb-4">Payment Information</h2>
                      <div className="glass-card p-6 space-y-6">
                        <Tabs defaultValue="credit-card" onValueChange={(value) => handleSelectChange("paymentMethod", value)}>
                          <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="credit-card">Credit Card</TabsTrigger>
                            <TabsTrigger value="pay-at-property">Pay at Property</TabsTrigger>
                          </TabsList>
                          <TabsContent value="credit-card" className="space-y-4 mt-4">
                            <div className="space-y-2">
                              <Label htmlFor="cardName">Name on Card <span className="text-red-500">*</span></Label>
                              <Input 
                                id="cardName" 
                                name="cardName" 
                                value={formData.cardName} 
                                onChange={handleInputChange}
                                className={validationErrors.cardName ? "border-red-500" : ""}
                              />
                              {validationErrors.cardName && (
                                <p className="text-sm text-red-500">{validationErrors.cardName}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cardNumber">Card Number <span className="text-red-500">*</span></Label>
                              <Input 
                                id="cardNumber" 
                                name="cardNumber" 
                                value={formData.cardNumber} 
                                onChange={handleInputChange}
                                placeholder="0000 0000 0000 0000"
                                className={validationErrors.cardNumber ? "border-red-500" : ""}
                              />
                              {validationErrors.cardNumber && (
                                <p className="text-sm text-red-500">{validationErrors.cardNumber}</p>
                              )}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="cardExpiry">Expiry Date <span className="text-red-500">*</span></Label>
                                <Input 
                                  id="cardExpiry" 
                                  name="cardExpiry" 
                                  value={formData.cardExpiry} 
                                  onChange={handleInputChange}
                                  placeholder="MM/YY"
                                  className={validationErrors.cardExpiry ? "border-red-500" : ""}
                                />
                                {validationErrors.cardExpiry && (
                                  <p className="text-sm text-red-500">{validationErrors.cardExpiry}</p>
                                )}
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="cardCvc">CVC <span className="text-red-500">*</span></Label>
                                <Input 
                                  id="cardCvc" 
                                  name="cardCvc" 
                                  value={formData.cardCvc} 
                                  onChange={handleInputChange}
                                  placeholder="123"
                                  className={validationErrors.cardCvc ? "border-red-500" : ""}
                                />
                                {validationErrors.cardCvc && (
                                  <p className="text-sm text-red-500">{validationErrors.cardCvc}</p>
                                )}
                              </div>
                            </div>
                          </TabsContent>
                          <TabsContent value="pay-at-property" className="mt-4 space-y-4">
                            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                              <p className="text-sm text-blue-900 dark:text-blue-100">
                                Payment will be collected during your stay at the property. For security purposes, please upload a copy of your passport or ID card.
                              </p>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="identityDocument">Upload Passport or ID Card <span className="text-red-500">*</span></Label>
                              <Input 
                                id="identityDocument" 
                                name="identityDocument" 
                                type="file"
                                accept="image/jpeg,image/png,application/pdf"
                                onChange={handleFileUpload}
                                className={validationErrors.identityDocument ? "border-red-500" : ""}
                              />
                              <p className="text-xs text-muted-foreground">
                                Accepted formats: JPEG, PNG, PDF (Max size: 5MB)
                              </p>
                              {validationErrors.identityDocument && (
                                <p className="text-sm text-red-500">{validationErrors.identityDocument}</p>
                              )}
                              {formData.identityDocument && (
                                <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                                  <Check className="h-4 w-4" />
                                  <span>{formData.identityDocument.name} uploaded successfully</span>
                                </div>
                              )}
                            </div>
                          </TabsContent>
                        </Tabs>
                      </div>
                    </form>
                  </div>
                  
                  {/* Booking Summary */}
                  <div className="md:col-span-1">
                    <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>
                    <div className="glass-card p-6 sticky top-24">
                      {selectedApartment && (
                        <>
                          <div className="pb-4 border-b">
                            <h3 className="font-medium mb-1">{selectedApartment.name}</h3>
                            <p className="text-sm text-muted-foreground">{selectedApartment.location}</p>
                          </div>
                          
                          <div className="py-4 border-b space-y-2">
                            <div className="flex justify-between items-center">
                              <span>Check-in</span>
                              <span className="font-medium">
                                {startDate ? format(startDate, "EEE, MMM d, yyyy") : "Not selected"}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Check-out</span>
                              <span className="font-medium">
                                {endDate ? format(endDate, "EEE, MMM d, yyyy") : "Not selected"}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Guests</span>
                              <span className="font-medium">
                                {adults} {parseInt(adults) === 1 ? "Adult" : "Adults"}
                                {parseInt(children) > 0 && `, ${children} ${parseInt(children) === 1 ? "Child" : "Children"}`}
                              </span>
                            </div>
                          </div>
                          
                          <div className="py-4 border-b space-y-2">
                            <div className="flex justify-between items-center">
                              <span>
                                ${selectedApartment.price} x {nightsCount} {nightsCount === 1 ? "night" : "nights"}
                              </span>
                              <span className="font-medium">${selectedApartment.price * nightsCount}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Cleaning fee</span>
                              <span className="font-medium">$50</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Service fee</span>
                              <span className="font-medium">$30</span>
                            </div>
                          </div>
                          
                          <div className="pt-4">
                            <div className="flex justify-between items-center font-bold">
                              <span>Total</span>
                              <span>${totalPrice + 50 + 30}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between mt-8">
                  <Button 
                    variant="outline"
                    onClick={() => setCurrentStep(1)}
                  >
                    Back
                  </Button>
                  <Button 
                    className="btn-primary"
                    onClick={handleProceedToConfirmation}
                  >
                    Review & Confirm <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
          
          {/* Step 3: Confirmation */}
          {currentStep === 3 && (
            <div className="animate-fade-in [animation-delay:300ms]">
              <div className="max-w-4xl mx-auto">
                {!isBookingConfirmed ? (
                  <>
                    <h2 className="text-xl font-semibold mb-6">Review Booking Details</h2>
                    
                    <div className="glass-card p-6 mb-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Apartment Details */}
                        <div>
                          <h3 className="text-lg font-medium mb-4">Accommodation Details</h3>
                          {selectedApartment && (
                            <div className="space-y-4">
                              <div className="rounded-lg overflow-hidden">
                                <img 
                                  src={selectedApartment.image} 
                                  alt={selectedApartment.name}
                                  className="w-full h-48 object-cover"
                                />
                              </div>
                              <div>
                                <h4 className="font-semibold">{selectedApartment.name}</h4>
                                <p className="text-sm text-muted-foreground">{selectedApartment.location}</p>
                              </div>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Check-in:</span>
                                  <span className="font-medium">
                                    {startDate ? format(startDate, "EEE, MMM d, yyyy") : "Not selected"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Check-out:</span>
                                  <span className="font-medium">
                                    {endDate ? format(endDate, "EEE, MMM d, yyyy") : "Not selected"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Guests:</span>
                                  <span className="font-medium">
                                    {adults} {parseInt(adults) === 1 ? "Adult" : "Adults"}
                                    {parseInt(children) > 0 && `, ${children} ${parseInt(children) === 1 ? "Child" : "Children"}`}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {/* Guest Details */}
                        <div>
                          <h3 className="text-lg font-medium mb-4">Guest Details</h3>
                          <div className="space-y-4">
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span>Name:</span>
                                <span className="font-medium">{formData.firstName} {formData.lastName}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Email:</span>
                                <span className="font-medium">{formData.email}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Phone:</span>
                                <span className="font-medium">{formData.phone}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Address:</span>
                                <span className="font-medium">{formData.address}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>City:</span>
                                <span className="font-medium">{formData.city}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Country:</span>
                                <span className="font-medium">{formData.country}</span>
                              </div>
                            </div>
                            
                            {formData.specialRequests && (
                              <div>
                                <h4 className="font-medium mb-1">Special Requests:</h4>
                                <p className="text-sm text-muted-foreground">{formData.specialRequests}</p>
                              </div>
                            )}
                            
                            <div>
                              <h4 className="font-medium mb-1">Payment Method:</h4>
                              <p className="text-sm">
                                {formData.paymentMethod === "credit-card" ? (
                                  <span className="flex items-center">
                                    <CreditCard className="h-4 w-4 mr-2" />
                                    Credit Card (ending in {formData.cardNumber.slice(-4) || "****"})
                                  </span>
                                ) : (
                                  <span>
                                    Pay at Property
                                    {formData.identityDocument && (
                                      <span className="block text-xs text-muted-foreground mt-1">
                                        Document uploaded: {formData.identityDocument.name}
                                      </span>
                                    )}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Price Summary */}
                    <div className="glass-card p-6 mb-8">
                      <h3 className="text-lg font-medium mb-4">Price Summary</h3>
                      <div className="space-y-2">
                        {selectedApartment && (
                          <>
                            <div className="flex justify-between items-center">
                              <span>
                                ${selectedApartment.price} x {nightsCount} {nightsCount === 1 ? "night" : "nights"}
                              </span>
                              <span className="font-medium">${selectedApartment.price * nightsCount}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Cleaning fee</span>
                              <span className="font-medium">$50</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Service fee</span>
                              <span className="font-medium">$30</span>
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t mt-4">
                              <span className="font-semibold">Total</span>
                              <span className="font-bold text-xl">${totalPrice + 50 + 30}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    
                    {/* Terms and Conditions */}
                    <div className="mb-8">
                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          id="terms"
                          className="mt-1 mr-3"
                        />
                        <label htmlFor="terms" className="text-sm text-muted-foreground">
                          I agree to the <a href="#" className="text-primary underline">Terms and Conditions</a> and <a href="#" className="text-primary underline">Privacy Policy</a>. I understand that my booking is subject to the property's cancellation policy.
                        </label>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button 
                        variant="outline"
                        onClick={() => setCurrentStep(2)}
                      >
                        Back
                      </Button>
                      <Button 
                        className="btn-primary"
                        onClick={handleSubmitBooking}
                      >
                        Confirm Booking <Check className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="glass-card p-8 text-center animate-fade-in">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
                    <p className="text-muted-foreground mb-6">
                      Your reservation has been successfully confirmed. A confirmation email has been sent to {formData.email}.
                    </p>
                    <p className="font-medium mb-8">
                      Booking Reference: <span className="text-primary">MRS-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</span>
                    </p>
                    <Button asChild className="btn-primary">
                      <Link to="/">Return to Homepage</Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
