CareConnect — Healthcare Caregiver Platform

CareConnect is a full-stack web application that connects users with verified healthcare caregivers.
It allows users to browse caregivers, view detailed profiles, book services, and enables admins to manage caregivers and bookings through a dashboard.

The project is built with a modern frontend stack and a RESTful backend, using a relational database for persistence.

Features
User Features

Browse available caregivers

View detailed caregiver profiles

Book a caregiver for a selected duration

Receive booking confirmation with a unique booking ID

Caregiver Features

Apply to become a caregiver through an onboarding form

Applications are reviewed by an admin before going live

Admin Features

View platform statistics (caregivers, bookings)

Review caregiver applications

Approve caregivers to make them publicly visible

Tech Stack
Frontend

React

TypeScript

Vite

Tailwind CSS

React Router

Backend

Node.js

Express.js

MySQL

REST API architecture

Project Structure
Healthcare Web App UI Design/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── CaregiverListing.tsx
│   │   ├── CaregiverProfile.tsx
│   │   ├── BookingSummary.tsx
│   │   ├── BookingSuccess.tsx
│   │   ├── CaregiverOnboarding.tsx
│   │   └── AdminDashboard.tsx
│   └── main.tsx
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md

How It Works

Users browse caregivers from the public listing.

Clicking a caregiver opens a detailed profile page.

Users can book a caregiver, which creates a booking record in the database.

Caregivers who apply are stored as pending requests.

Admins review and approve caregivers before they appear publicly.

The admin dashboard displays real-time statistics from the database.

Running the Project Locally
Backend
cd backend
npm install
npm run dev


Backend runs on:

http://localhost:5000

Frontend
npm install
npm run dev


Frontend runs on:

http://localhost:3001

Database

MySQL is used as the primary database

Tables include:

caregivers

caregiver_requests

bookings

All data operations are handled through the backend API.

Current Status

Core features implemented

End-to-end booking flow working

Admin approval workflow implemented

Ready for further enhancements such as authentication, notifications, and deployment

Future Improvements

User and admin authentication

Email notifications

Payment integration

Deployment to cloud infrastructure

Role-based access control

Author

Hashir Qureshi