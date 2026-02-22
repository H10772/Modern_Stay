# Implementation Plan: Egypt Localization

## Overview

This implementation plan breaks down the Egypt localization feature into discrete coding tasks. Each task builds on previous work to systematically update the application with Egyptian locations, EGP pricing, functional buttons, and bilingual content.

## Tasks

- [ ] 1. Update accommodation data with Egyptian locations and EGP pricing
  - Modify `src/components/apartment/ApartmentData.ts` to include Egyptian coastal cities
  - Convert all prices from USD to EGP (multiply by 30)
  - Update accommodation names to include Egyptian themes
  - Update descriptions to reference Egyptian geographic features (Red Sea, Mediterranean, etc.)
  - Ensure at least 6 accommodations with diverse Egyptian locations
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.3, 4.1, 4.2, 4.4_

- [ ]* 1.1 Write property tests for accommodation data
  - **Property 1: All accommodations have Egyptian locations**
  - **Property 3: Egyptian geographic references in descriptions**
  - **Property 5: Price conversion accuracy**
  - **Property 11: Egyptian-themed accommodation names**
  - **Validates: Requirements 1.1, 1.2, 1.3, 2.3, 4.2, 4.4**

- [ ] 2. Update English localization files with Egyptian content
  - Modify `src/locales/en.ts` to update contact information with Egyptian address
  - Update phone numbers to use +20 country code
  - Update business hours to reference EET/EEST timezone
  - Update any location references in hero, features, and other sections
  - _Requirements: 5.1, 5.2, 5.4_

- [ ]* 2.1 Write unit tests for contact information
  - Test that address contains "Egypt"
  - Test that phone number starts with "+20"
  - Test that business hours mention timezone
  - _Requirements: 5.1, 5.2, 5.4_

- [ ] 3. Update Arabic localization files with Egyptian content
  - Modify all files in `src/locales/ar/` directory
  - Translate accommodation names and descriptions to Arabic
  - Ensure Egyptian location names are properly translated
  - Update contact information in Arabic
  - Use Arabic currency symbol "ج.م" for prices
  - _Requirements: 6.1, 6.2, 6.3, 1.4_

- [ ]* 3.1 Write property tests for Arabic translations
  - **Property 2: Location consistency across languages**
  - **Property 13: Arabic translation completeness**
  - **Property 14: Arabic currency formatting**
  - **Validates: Requirements 1.4, 6.1, 6.2, 6.3**

- [ ] 4. Update currency display formatting
  - Modify `src/components/ApartmentCard.tsx` to display "EGP" instead of "$"
  - Update `src/pages/BookingPage.tsx` price displays to use EGP
  - Add thousands separator formatting for prices (e.g., "5,400")
  - Ensure currency symbol changes based on language (EGP vs ج.م)
  - _Requirements: 2.1, 2.2, 2.4_

- [ ]* 4.1 Write property tests for currency formatting
  - **Property 4: All prices display EGP currency**
  - **Property 6: Egyptian currency formatting**
  - **Validates: Requirements 2.1, 2.2, 2.4**

- [ ] 5. Verify and fix booking form functionality
  - Review `src/components/BookingForm.tsx` for proper form submission
  - Ensure "Check Availability" button validates inputs before submission
  - Add loading state during form submission
  - Verify form reset after successful submission
  - _Requirements: 3.2, 3.5_

- [ ]* 5.1 Write property tests for form validation
  - **Property 7: Form validation triggers on submission**
  - **Property 17: Date validation in booking form**
  - **Property 18: Email format validation**
  - **Property 19: Egyptian phone number validation**
  - **Property 20: Submit button state management**
  - **Validates: Requirements 3.2, 8.1, 8.2, 8.3, 8.4, 8.5**

- [ ] 5.2 Implement guest information required fields validation
  - Add validation logic to `src/pages/BookingPage.tsx` for guest information step
  - Mark required fields: First Name, Last Name, Email, Phone, Address, City, Country
  - Disable "Continue" button until all required fields are filled
  - Display validation errors next to empty fields when user attempts to proceed
  - Ensure form data persists when navigating back and forward
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [ ]* 5.3 Write property tests for guest information validation
  - **Property 21: Guest information required fields validation**
  - **Property 22: Guest information validation error display**
  - **Property 23: Guest information persistence**
  - **Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5**

- [ ] 5.4 Implement payment method validation with required fields
  - Update payment section in `src/pages/BookingPage.tsx`
  - Make credit card fields required when "Credit Card" is selected
  - Add file upload component for passport/ID when "Pay at Property" is selected
  - Validate file type (JPEG, PNG, PDF) and size (max 5MB)
  - Disable "Continue" button until all required payment fields are completed
  - Display validation errors for missing required fields
  - Add preview for uploaded document
  - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.9_

- [ ]* 5.5 Write property tests for payment method validation
  - **Property 24: Payment method selection**
  - **Property 25: Credit card fields visibility and requirement**
  - **Property 26: Pay at property document upload requirement**
  - **Property 27: File upload validation**
  - **Property 28: Payment completion validation**
  - **Validates: Requirements 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.9**

- [ ] 6. Verify and fix accommodation selection functionality
  - Review `src/components/ApartmentCard.tsx` for "View Details" button
  - Review `src/pages/BookingPage.tsx` for "Select" button functionality
  - Ensure only one accommodation can be selected at a time
  - Add visual feedback for selected accommodation
  - _Requirements: 3.3_

- [ ]* 6.1 Write property tests for selection state
  - **Property 8: Accommodation selection state management**
  - **Validates: Requirements 3.3**

- [ ] 7. Verify and fix booking flow navigation
  - Review `src/pages/BookingPage.tsx` step progression logic
  - Ensure "Continue" button advances to next step
  - Ensure "Back" button returns to previous step
  - Verify step indicator updates correctly
  - _Requirements: 3.4_

- [ ]* 7.1 Write property tests for step progression
  - **Property 9: Booking flow step progression**
  - **Validates: Requirements 3.4**

- [ ] 8. Verify and fix booking confirmation
  - Review `src/pages/BookingPage.tsx` confirmation logic
  - Ensure "Confirm Booking" button processes booking
  - Display confirmation message with booking details
  - Add booking reference number generation
  - _Requirements: 3.5_

- [ ]* 8.1 Write property tests for booking confirmation
  - **Property 10: Booking confirmation state**
  - **Validates: Requirements 3.5**

- [ ] 9. Verify and fix navigation functionality
  - Review `src/components/Navbar.tsx` for all navigation links
  - Ensure each menu item navigates to correct page
  - Verify logo click navigates to home page
  - Add active state highlighting for current page
  - Test navigation on all pages
  - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [ ]* 9.1 Write property tests for navigation
  - **Property 15: Navigation link functionality**
  - **Property 16: Active navigation highlighting**
  - **Validates: Requirements 7.1, 7.2, 7.4**

- [ ]* 9.2 Write unit test for logo navigation
  - Test that clicking logo navigates to home page
  - _Requirements: 7.3_

- [ ] 10. Verify and fix "Book Now" button functionality
  - Review all "Book Now" buttons across the application
  - Ensure they navigate to `/booking` page
  - Verify button styling and hover states
  - Test on Index, Apartments, and other pages
  - _Requirements: 3.1_

- [ ]* 10.1 Write unit test for Book Now navigation
  - Test that "Book Now" button navigates to booking page
  - _Requirements: 3.1_

- [ ] 11. Update contact page with Egyptian information
  - Modify `src/pages/Contact.tsx` with Egyptian address
  - Update phone number display with +20 format
  - Update map location if embedded (or remove if not applicable)
  - Ensure contact form works correctly
  - _Requirements: 5.1, 5.2_

- [ ]* 11.1 Write property test for phone number format
  - **Property 12: Egyptian phone number format**
  - **Validates: Requirements 5.2**

- [ ] 12. Final integration testing and bug fixes
  - Test complete user journey from home to booking confirmation
  - Test language switching on all pages
  - Test all buttons and links
  - Fix any discovered issues
  - Verify responsive design on mobile
  - _Requirements: All_

- [ ] 13. Checkpoint - Ensure all tests pass
  - Run all unit tests and property tests
  - Verify no console errors
  - Ask the user if questions arise

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
- The checkpoint ensures incremental validation before completion
