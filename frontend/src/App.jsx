import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import ToastContainer from './components/common/ToastContainer';

import HomePage from './pages/customer/HomePage';
import ExploreToursPage from './pages/customer/ExploreToursPage';
import TourDetailPage from './pages/customer/TourDetailPage';
import BookingInfoPage from './pages/customer/BookingInfoPage';
import PaymentPage from './pages/customer/PaymentPage';
import PaymentSuccessPage from './pages/customer/PaymentSuccessPage';
import VoucherPage from './pages/customer/VoucherPage';
import MyBookingsPage from './pages/customer/MyBookingsPage';
import FavoritesPage from './pages/customer/FavoritesPage';
import ReviewTourPage from './pages/customer/ReviewTourPage';
import ProfilePage from './pages/customer/ProfilePage';
import DestinationsPage from './pages/customer/DestinationsPage';
import AboutPage from './pages/customer/AboutPage';
import LoginPage from './pages/customer/LoginPage';
import RegisterPage from './pages/customer/RegisterPage';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminToursPage from './pages/admin/AdminToursPage';
import AdminTourFormPage from './pages/admin/AdminTourFormPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminBookingDetailPage from './pages/admin/AdminBookingDetailPage';
import AdminPaymentsPage from './pages/admin/AdminPaymentsPage';
import AdminQrVerifyPage from './pages/admin/AdminQrVerifyPage';
import AdminDestinationsPage from './pages/admin/AdminDestinationsPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminReviewsPage from './pages/admin/AdminReviewsPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RequireAuth({ children }) {
  const { loggedIn } = useApp();
  const location = useLocation();
  if (!loggedIn) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname + location.search, reason: 'booking' }}
        replace
      />
    );
  }
  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Customer Browsing */}
          <Route path="/" element={<HomePage />} />
          <Route path="/tours" element={<ExploreToursPage />} />
          <Route path="/tours/:tourId" element={<TourDetailPage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Booking & Customer Account Flows */}
          <Route path="/booking" element={<RequireAuth><BookingInfoPage /></RequireAuth>} />
          <Route path="/booking/:tourId" element={<RequireAuth><BookingInfoPage /></RequireAuth>} />
          <Route path="/payment" element={<RequireAuth><PaymentPage /></RequireAuth>} />
          <Route path="/payment/:bookingCode" element={<RequireAuth><PaymentPage /></RequireAuth>} />
          <Route path="/payment/success/:bookingCode" element={<RequireAuth><PaymentSuccessPage /></RequireAuth>} />
          <Route path="/voucher/:bookingCode" element={<RequireAuth><VoucherPage /></RequireAuth>} />
          <Route path="/my-bookings" element={<RequireAuth><MyBookingsPage /></RequireAuth>} />
          <Route path="/reviews/new" element={<RequireAuth><ReviewTourPage /></RequireAuth>} />
          <Route path="/reviews/new/:bookingCode" element={<RequireAuth><ReviewTourPage /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />

          {/* Admin Dashboard (13 Screens) */}
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/tours" element={<AdminToursPage />} />
          <Route path="/admin/tours/new" element={<AdminTourFormPage />} />
          <Route path="/admin/tours/:tourId/edit" element={<AdminTourFormPage />} />
          <Route path="/admin/bookings" element={<AdminBookingsPage />} />
          <Route path="/admin/bookings/:bookingCode" element={<AdminBookingDetailPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
          <Route path="/admin/qr-verify" element={<AdminQrVerifyPage />} />
          <Route path="/admin/destinations" element={<AdminDestinationsPage />} />
          <Route path="/admin/categories" element={<AdminCategoriesPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/reviews" element={<AdminReviewsPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/profile" element={<AdminProfilePage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
