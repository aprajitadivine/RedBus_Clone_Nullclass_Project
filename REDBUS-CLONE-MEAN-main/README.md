# TedBus (RedBus Clone) - MEAN Stack Project

TedBus is a full-stack bus booking platform inspired by RedBus. It supports route discovery, ticket booking, cancellation with refund tracking, enhanced reviews, dynamic pricing, and profile-based trip management.

## Table of Contents

1. Project Overview
2. Problem Statement
3. Objectives
4. High-Level Design (HLD)
5. Low-Level Design (LLD)
6. Technology Stack
7. Folder and File Structure
8. Database Design
9. API Reference
10. Authentication and Security
11. Booking and Payment Flow
12. UML Diagram Suggestions
13. User Module - Pages
14. Admin Module - Scope
15. Elite Features
16. How the Code Works
17. Testing Strategy
18. Deployment Guide
19. Screenshots Checklist
20. Testing Checklist
21. Benefits and Impact
22. Limitations
23. Future Enhancements
24. Conclusion
25. References

## 1) Project Overview

TedBus is built with Angular on the frontend and Express + MongoDB on the backend. The app allows users to:

- Search routes and buses
- Book tickets
- Manage trips from profile
- Cancel bookings with refund policy
- Add rich reviews (photos, replies, helpful votes, flagging)
- View mock flight status and inventory preferences
- Track demand-based dynamic pricing and freeze fare for a short window

## 2) Problem Statement

Travel booking users often face:

- Fragmented booking and cancellation experiences
- Poor refund visibility
- Weak review quality and moderation
- Lack of demand-aware pricing transparency

TedBus addresses these with an integrated user journey from search to post-trip feedback.

## 3) Objectives

- Build an end-to-end booking platform with modern UI
- Improve trust with refund tracker and policy transparency
- Enhance reviews with engagement and moderation tools
- Simulate travel intelligence with pricing and status modules
- Keep code modular and easy to extend

## 4) High-Level Design (HLD)

- Frontend: Angular SPA on port 4200
- Backend: Express REST API on port 5000
- Data Layer: MongoDB Atlas via Mongoose
- Communication: JSON over HTTP

Flow:

User Interface -> Angular Services -> Express Routes -> Controllers -> MongoDB

## 5) Low-Level Design (LLD)

Core backend modules:

- controllers/bookingController.js
- controllers/reviewController.js
- controllers/travelFeaturesController.js
- models/booking.js, review.js, route.js, bus.js, customer.js
- routes/booking.js, reviewRoutes.js, travelFeatures.js and others

Core frontend modules:

- Component/landing-page, selectbus-page, payment-page, profile-page, route-details
- service/bus.service.ts, review.service.ts, travel-features.service.ts
- model/booking.model.ts and other typed models

## 6) Technology Stack

Frontend:

- Angular 17
- Angular Material
- Tailwind CSS
- ngx-translate

Backend:

- Node.js
- Express
- Mongoose
- body-parser, cors
- nodemon

Database:

- MongoDB Atlas

## 7) Folder and File Structure

Main working root in this repository:

- TEDBUS-REDBUS CLONE/REDBUS-CLONE-MEAN-main/frontend

Inside frontend:

- src/app/Component/ - UI pages and reusable feature components
- src/app/service/ - API service layer
- src/app/model/ - TypeScript interfaces
- server/controller/ - API logic
- server/models/ - Mongoose schemas
- server/routes/ - route wiring
- server/index.js - app bootstrap and middleware

## 8) Database Design

Important collections:

- Booking
    - cancellation state
    - refund policy percent, amount, status, tracker
    - seat and room preferences
    - pricing metadata

- Review
    - rating, comment
    - photos
    - helpfulVotes
    - replies
    - moderation flags

- Route
    - departure and arrival metadata
    - averageRating and totalReviews

## 9) API Reference

Base URL: http://localhost:5000

Booking:

- POST /booking
- GET /booking/:id
- PATCH /booking/:id/cancel
- PATCH /booking/:id/refund-status
- GET /booking/:id/refund-status

Reviews:

- POST /api/reviews/add
- GET /api/reviews/:routeId
- PATCH /api/reviews/:reviewId/helpful
- POST /api/reviews/:reviewId/reply
- PATCH /api/reviews/:reviewId/flag

Travel Features:

- GET /api/flights/status/:flightNumber
- POST /api/flights/status/:flightNumber/notifications
- GET /api/inventory/seat-map/:tripId
- GET /api/inventory/room-grid/:hotelId
- POST /api/inventory/preferences/:customerId
- GET /api/inventory/preferences/:customerId
- GET /api/pricing/:routeId
- POST /api/pricing/freeze

## 10) Authentication and Security

- Google sign-in integration in navbar flow
- CORS enabled for frontend-backend interaction
- Input validation in controllers (basic checks)
- Recommendation: move secrets and DB URL to environment variables for production

## 11) Booking and Payment Flow

1. User searches route and date
2. User selects bus and preferences
3. User completes booking
4. Booking appears in profile trips
5. User can cancel and track refund lifecycle

## 12) UML Diagram Suggestions

Suggested diagrams for report/presentation:

- Use Case Diagram (User, Admin)
- Class Diagram (Booking, Review, Route, Bus)
- Sequence Diagram (Search -> Book -> Pay -> Confirm)
- Activity Diagram (Cancellation and refund path)

## 13) User Module - Pages

- Landing Page
- Select Bus Page
- Payment Page
- Route Details Page
- Profile Page and My Trips

## 14) Admin Module - Scope

Current repo focuses mainly on user features. Admin capabilities can be extended to:

- Route and bus inventory management
- Booking oversight
- Review moderation dashboard
- Analytics and reports

## 15) Elite Features

Implemented standout features:

1. Cancellation with refund policy and tracker
2. Rich reviews: photos, replies, helpful votes, flagging
3. Mock flight status with notifications
4. Seat and room preferences
5. Dynamic pricing (weekend/holiday multipliers)
6. Price freeze window with expiry

## 16) How the Code Works

- Angular components call service methods
- Services invoke backend REST endpoints
- Controllers apply business rules and persist via Mongoose
- Result is mapped back to frontend state and UI widgets

## 17) Testing Strategy

Recommended test layers:

- Unit tests for services and utility methods
- Integration tests for API routes and controllers
- End-to-end checks for booking and cancellation flows

Current status:

- Build validated for Angular app
- Runtime validation done by running frontend and backend locally

## 18) Deployment Guide

Prerequisites:

- Node.js 18+
- npm 9+
- MongoDB Atlas connectivity

Run backend:

```bash
cd "TEDBUS-REDBUS CLONE/REDBUS-CLONE-MEAN-main/frontend/server"
npm install
npm start
```

Run frontend:

```bash
cd "TEDBUS-REDBUS CLONE/REDBUS-CLONE-MEAN-main/frontend"
npm install --legacy-peer-deps
npx ng serve --open
```

Production build:

```bash
cd "TEDBUS-REDBUS CLONE/REDBUS-CLONE-MEAN-main/frontend"
npx ng build
```

## 19) Screenshots Checklist

Capture these for report:

- Landing page
- Search and bus listing
- Booking page
- My trips refund tracker
- Review interactions
- Dynamic pricing section

## 20) Testing Checklist

- Route search works
- Booking creation works
- Cancellation applies correct refund policy
- Refund status transitions visible
- Review add/helpful/reply/flag works
- Pricing endpoint returns multiplier and history
- Preferences save and fetch works

## 21) Benefits and Impact

- Better user trust via transparent policies
- Richer engagement through review tooling
- Strong portfolio-grade full-stack architecture
- Extendable modules for real-world product growth

## 22) Limitations

- Some modules rely on mock data (flight status/inventory)
- No complete admin dashboard yet
- Payment is simplified for demo scope

## 23) Future Enhancements

- Real payment gateway integration
- JWT/role-based auth hardening
- Notification channels (email/SMS/push)
- Admin analytics and moderation console
- CI/CD automation and containerized deployment

## 24) Conclusion

TedBus demonstrates a practical MEAN-stack booking platform with advanced travel features and a strong foundation for production-level expansion.

## 25) References

- Angular Documentation
- Express Documentation
- MongoDB and Mongoose Documentation
- Angular Material Documentation
- RedBus product inspiration
