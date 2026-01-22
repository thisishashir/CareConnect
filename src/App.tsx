import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { CareTypeSelection } from './components/CareTypeSelection';
import { CaregiverListing } from './components/CaregiverListing';
import { CaregiverProfile } from './components/CaregiverProfile';
import { BookingSummary } from './components/BookingSummary';
import { BookingSuccess } from './components/BookingSuccess';
import { CaregiverOnboarding } from './components/CaregiverOnboarding';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/select-care" element={<CareTypeSelection />} />
        <Route path="/caregivers" element={<CaregiverListing />} />
        <Route path="/caregiver/:id" element={<CaregiverProfile />} />
        <Route path="/booking-summary" element={<BookingSummary />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/caregiver-onboarding" element={<CaregiverOnboarding />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
