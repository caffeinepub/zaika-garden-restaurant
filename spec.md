# Zaika Garden Restaurant

## Current State
New project. No existing pages or backend.

## Requested Changes (Diff)

### Add
- Full restaurant website with 8 sections: Hero, About Us, Menu, Services, Gallery, Reviews, Contact, Footer
- Smooth scroll navigation with sticky header
- Table booking modal / form
- Google Maps embed for restaurant location
- Call and Directions action buttons

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend
- Store table booking requests (name, phone, date, time, party size, message)
- Store contact form submissions
- Expose query to retrieve bookings (admin use)

### Frontend Sections
1. **Sticky Navbar** – Logo, nav links (Home, About, Menu, Services, Gallery, Reviews, Contact), Book Table CTA button
2. **Hero Section** – Full-screen background food image, headline "Zaika Garden Restaurant – Best Family Restaurant in Palanpur", subtext, two CTAs: View Menu + Book Table
3. **About Us** – Two-column layout with garden image, story text, key stats (rating, reviews, price range, years)
4. **Menu Section** – Grid of popular dish cards with generated food images, dish name, short description
   - Masala Papad, Pizza, Butter Chapatti, Paper Plain Dosa, Chicken Tikka Masala, Paneer Pathiyala, Kaju Curry
5. **Services Section** – Icon cards: Family Dining, Party Hall, Garden Seating, Fast Service, Online Ordering, Drive-through, No-contact Delivery
6. **Photo Gallery** – Masonry/grid layout of restaurant interior, food, and garden area images
7. **Customer Reviews** – Rating badge (4.2★, 1500+ reviews), testimonial cards with customer names and quotes
8. **Contact Section** – Address, phone, hours, Google Maps iframe embed, Call button, Get Directions button
9. **Book Table Modal** – Form: name, phone, date, time, party size, special requests; submits to backend
10. **Footer** – Logo, nav links, social media icons (Facebook, Instagram, Twitter), address, copyright

### Data
- 7 dish entries with name, description, price range
- 5 customer testimonials
- Restaurant info (address, phone, hours)
