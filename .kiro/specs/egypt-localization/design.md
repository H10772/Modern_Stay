# Design Document: Egypt Localization

## Overview

This design document outlines the approach for localizing the MareSereno booking website to Egypt. The implementation will update location data, convert prices to Egyptian Pounds (EGP), ensure all interactive buttons function correctly, and maintain bilingual content consistency.

## Architecture

The localization will follow a data-driven approach:

1. **Data Layer**: Update static data files with Egyptian locations and EGP pricing
2. **Component Layer**: Ensure all interactive components have proper event handlers
3. **Localization Layer**: Update translation files for Arabic content
4. **Validation Layer**: Add form validation for Egyptian-specific formats

### Component Structure

```
src/
├── components/
│   ├── apartment/
│   │   └── ApartmentData.ts (Update with Egyptian data)
│   ├── ApartmentCard.tsx (Verify button functionality)
│   ├── BookingForm.tsx (Verify form submission)
│   └── Navbar.tsx (Verify navigation links)
├── locales/
│   ├── en.ts (Update English content)
│   └── ar/ (Update Arabic translations)
└── pages/
    ├── BookingPage.tsx (Verify booking flow)
    └── Contact.tsx (Update contact information)
```

## Components and Interfaces

### 1. Accommodation Data Structure

```typescript
interface ApartmentProps {
  id: string;
  name: string;              // Egyptian-themed names
  description: string;       // Updated descriptions
  price: number;            // Converted to EGP
  capacity: number;
  size: number;
  image: string;
  location: string;         // Egyptian locations
  features: string[];
}
```

### 2. Egyptian Locations

The system will use these Egyptian coastal destinations:
- **Hurghada** - Red Sea resort city
- **Sharm El Sheikh** - South Sinai resort town
- **Marsa Alam** - Red Sea coastal town
- **Ain Sokhna** - Gulf of Suez resort
- **Alexandria** - Mediterranean coastal city
- **Dahab** - Red Sea town

### 3. Currency Conversion

Price conversion from USD to EGP:
- Conversion rate: 1 USD ≈ 30 EGP (approximate market rate)
- All prices will be multiplied by 30 and rounded appropriately
- Display format: "EGP 5,400" or "5,400 ج.م"

### 4. Button Functionality Verification

All interactive buttons will be verified to have:
- Proper `onClick` handlers
- Correct navigation paths using `react-router-dom`
- Form submission handlers with validation
- Loading states where appropriate
- Disabled states based on validation

## Data Models

### Updated Accommodation Data

```typescript
export const allApartments: ApartmentProps[] = [
  {
    id: "1",
    name: "Deluxe Red Sea View Suite",
    description: "Luxurious suite with panoramic Red Sea views, modern amenities, and a private balcony.",
    price: 5400,  // 180 USD * 30
    capacity: 2,
    size: 45,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    location: "Hurghada Beachfront",
    features: ["Wi-Fi", "Kitchen", "Bathroom", "Air Conditioning", "TV", "Balcony"]
  },
  // ... more apartments
];
```

### Contact Information Model

```typescript
interface ContactInfo {
  address: string;          // Egyptian address
  phone: string;           // +20 format
  email: string;
  receptionHours: string;  // EET timezone
  checkInTime: string;
  checkOutTime: string;
}
```

### Translation Structure

```typescript
interface Translations {
  nav: NavigationTranslations;
  hero: HeroTranslations;
  apartments: ApartmentTranslations;
  booking: BookingTranslations;
  contact: ContactTranslations;
  // ... other sections
}
```

### Payment Form Data Model

```typescript
interface PaymentFormData {
  paymentMethod: "credit-card" | "pay-at-property";
  // Credit Card fields (required when paymentMethod === "credit-card")
  cardName?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvc?: string;
  // Document upload (required when paymentMethod === "pay-at-property")
  identityDocument?: File;
  documentType?: "passport" | "id-card";
}

interface FileUploadValidation {
  allowedTypes: string[];  // ["image/jpeg", "image/png", "application/pdf"]
  maxSize: number;         // in bytes (e.g., 5MB = 5 * 1024 * 1024)
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: All accommodations have Egyptian locations
*For any* accommodation in the system, the location field should contain one of the valid Egyptian coastal cities (Hurghada, Sharm El Sheikh, Marsa Alam, Ain Sokhna, Alexandria, Dahab).
**Validates: Requirements 1.1, 1.2, 4.4**

### Property 2: Location consistency across languages
*For any* accommodation, when the language is switched from English to Arabic, the location should maintain semantic equivalence (same city, just translated).
**Validates: Requirements 1.4**

### Property 3: Egyptian geographic references in descriptions
*For any* accommodation description, it should contain at least one Egyptian geographic reference (e.g., "Red Sea", "Mediterranean", "Sinai", "Gulf of Suez").
**Validates: Requirements 1.3**

### Property 4: All prices display EGP currency
*For any* price displayed in the UI, the rendered string should contain either "EGP" or "ج.م" currency symbol.
**Validates: Requirements 2.1, 2.2**

### Property 5: Price conversion accuracy
*For any* accommodation price, the EGP value should be within the range of 25-35 times the original USD value (accounting for exchange rate fluctuations).
**Validates: Requirements 2.3**

### Property 6: Egyptian currency formatting
*For any* price above 1000 EGP, the displayed format should include thousands separators (e.g., "5,400" not "5400").
**Validates: Requirements 2.4**

### Property 7: Form validation triggers on submission
*For any* booking form submission with invalid data, the system should display validation errors and prevent form submission.
**Validates: Requirements 3.2, 8.1**

### Property 8: Accommodation selection state management
*For any* accommodation, clicking the "Select" button should update the selected state, and only one accommodation should be selected at a time.
**Validates: Requirements 3.3**

### Property 9: Booking flow step progression
*For any* valid step in the booking flow, clicking "Continue" should increment the step counter by exactly 1.
**Validates: Requirements 3.4**

### Property 10: Booking confirmation state
*For any* completed booking form with valid data, clicking "Confirm Booking" should set the confirmation state to true and display the confirmation message.
**Validates: Requirements 3.5**

### Property 11: Egyptian-themed accommodation names
*For any* accommodation name, it should contain at least one Egyptian reference (e.g., "Red Sea", "Nile", "Pharaoh", "Egyptian", city names).
**Validates: Requirements 4.2**

### Property 12: Egyptian phone number format
*For any* phone number displayed in the contact section, it should start with the Egyptian country code "+20".
**Validates: Requirements 5.2**

### Property 13: Arabic translation completeness
*For any* accommodation, when language is set to Arabic, both the name and description fields should have non-empty Arabic translations.
**Validates: Requirements 6.1, 6.2**

### Property 14: Arabic currency formatting
*For any* price displayed when language is set to Arabic, the currency symbol "ج.م" should be present.
**Validates: Requirements 6.3**

### Property 15: Navigation link functionality
*For any* navigation menu item, clicking it should navigate to the corresponding page and update the URL.
**Validates: Requirements 7.1**

### Property 16: Active navigation highlighting
*For any* page in the application, the navigation menu should highlight the corresponding menu item with an active state.
**Validates: Requirements 7.2**

### Property 17: Date validation in booking form
*For any* booking form where check-out date is before or equal to check-in date, the system should display a validation error and prevent submission.
**Validates: Requirements 8.2**

### Property 18: Email format validation
*For any* email input that doesn't match the standard email pattern (contains @ and domain), the system should display a validation error.
**Validates: Requirements 8.3**

### Property 19: Egyptian phone number validation
*For any* phone number input in the booking form, if it doesn't match Egyptian phone format patterns, the system should display a validation error.
**Validates: Requirements 8.4**

### Property 20: Submit button state management
*For any* booking form, the submit button should only be enabled when all required fields are filled and all validations pass.
**Validates: Requirements 8.5**

### Property 21: Guest information required fields validation
*For any* attempt to proceed from guest information step, the system should only allow navigation if all required fields (First Name, Last Name, Email, Phone, Address, City, Country) are filled with valid data.
**Validates: Requirements 9.1, 9.2, 9.3**

### Property 22: Guest information validation error display
*For any* required field that is empty when user attempts to proceed, the system should display a validation error message next to that field.
**Validates: Requirements 9.4**

### Property 23: Guest information persistence
*For any* filled guest information form, navigating back and then forward should preserve all previously entered data.
**Validates: Requirements 9.5**

### Property 24: Payment method selection
*For any* booking flow, the system should allow selection between exactly two payment methods: "Credit Card" and "Pay at Property".
**Validates: Requirements 10.1**

### Property 25: Credit card fields visibility and requirement
*For any* payment method selection, when "Credit Card" is selected, all card input fields (Name on Card, Card Number, Expiry Date, CVC) should be visible and required for proceeding.
**Validates: Requirements 10.2, 10.3**

### Property 26: Pay at property document upload requirement
*For any* payment method selection, when "Pay at Property" is selected, the system should display a file upload field and require a passport or ID card image to be uploaded before proceeding.
**Validates: Requirements 10.4, 10.5, 10.6**

### Property 27: File upload validation
*For any* uploaded file in the payment section, the system should validate that the file is an image format (JPEG, PNG, or PDF).
**Validates: Requirements 10.7**

### Property 28: Payment completion validation
*For any* payment method, the "Continue" button should only be enabled when all required fields for that payment method are completed (card details for Credit Card, or document upload for Pay at Property).
**Validates: Requirements 10.9**

## Error Handling

### Data Validation Errors
- Missing or invalid location data should fall back to a default Egyptian location
- Invalid price data should log an error and display "Price unavailable"
- Missing translations should fall back to English content

### Form Validation Errors
- Empty required fields: Display "This field is required" message
- Invalid date range: Display "Check-out date must be after check-in date"
- Invalid email: Display "Please enter a valid email address"
- Invalid phone: Display "Please enter a valid Egyptian phone number (+20...)"

### Navigation Errors
- Invalid routes should redirect to 404 page
- Broken links should be caught and logged

### Button Click Errors
- Prevent double-submission with loading states
- Disable buttons during async operations
- Show error messages if operations fail

## Testing Strategy

### Unit Tests
Unit tests will verify specific examples and edge cases:
- Test that accommodation data contains exactly 6 items
- Test that contact address contains "Egypt"
- Test that logo click navigates to home page
- Test that business hours display includes timezone
- Test specific price conversions (e.g., $180 → EGP 5,400)

### Property-Based Tests
Property-based tests will verify universal properties across all inputs using **fast-check** library for TypeScript:
- Each property test will run a minimum of 100 iterations
- Tests will generate random accommodation data and verify properties hold
- Tests will generate random form inputs and verify validation works
- Each test will be tagged with: **Feature: egypt-localization, Property N: [property text]**

### Integration Tests
- Test complete booking flow from accommodation selection to confirmation
- Test language switching across all pages
- Test navigation between all pages
- Test form submission with various input combinations

### Manual Testing Checklist
- Verify all images display correctly
- Verify visual design matches Egyptian theme
- Verify all text is readable and properly formatted
- Verify responsive design on mobile devices

