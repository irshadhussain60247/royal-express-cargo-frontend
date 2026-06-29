import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './presentation/components/AuthContext';
import { LegalProvider } from './presentation/components/LegalContext';
import GlobalLegalModal from './presentation/components/GlobalLegalModal';
import SplashScreen from './presentation/views/SplashScreen';
import OnboardingScreen from './presentation/views/OnboardingScreen';
import LoginScreen from './presentation/views/LoginScreen';
import SignupScreen from './presentation/views/SignupScreen';
import UserHomeScreen from './presentation/views/UserHomeScreen';
import MyShipmentsScreen from './presentation/views/MyShipmentsScreen';
import LiveTrackingScreen from './presentation/views/LiveTrackingScreen';
import SupportCenterScreen from './presentation/views/SupportCenterScreen';
import AboutUsScreen from './presentation/views/AboutUsScreen';
import SettingsScreen from './presentation/views/SettingsScreen';
import NotificationsScreen from './presentation/views/NotificationsScreen';
import AllPremiumServicesScreen from './presentation/views/AllPremiumServicesScreen';
import AllHubsScreen from './presentation/views/AllHubsScreen';
import AllReviewsScreen from './presentation/views/AllReviewsScreen';
import AddChargerScreen from './presentation/views/AddChargerScreen';
import UserMainLayout from './presentation/layouts/UserMainLayout';
import AdminMainLayout from './presentation/layouts/AdminMainLayout';

// Admin Screens
import AdminDashboardScreen from './presentation/views/AdminDashboardScreen';
import AdminShipmentsScreen from './presentation/views/AdminShipmentsScreen';
import AdminUsersScreen from './presentation/views/AdminUsersScreen';
import AdminReviewsScreen from './presentation/views/AdminReviewsScreen';
import AdminSettingsScreen from './presentation/views/AdminSettingsScreen';
import AdminReceiptsScreen from './presentation/views/AdminReceiptsScreen';

import { useAuth } from './presentation/components/AuthContext';
import ScrollToTop from './presentation/components/ScrollToTop';
import { ThemeProvider } from './presentation/components/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LegalProvider>
          <Router>
            <ScrollToTop />
            <AppRoutes />
            <GlobalLegalModal />
          </Router>
        </LegalProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/splash" replace />} />
      <Route path="/splash" element={<SplashScreen />} />
      <Route path="/onboarding" element={<OnboardingScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/signup" element={<SignupScreen />} />
      <Route
        path="/dashboard"
        element={
          (user?.role === 'super_admin' || user?.role === 'sub_admin' || user?.role === 'admin')
            ? <AdminMainLayout />
            : <Navigate to="/home" replace />
        }
      >
        <Route index element={<AdminDashboardScreen />} />
        <Route path="shipments" element={<AdminShipmentsScreen />} />
        <Route path="users" element={<AdminUsersScreen />} />
        <Route path="reviews" element={<AdminReviewsScreen />} />
        <Route path="settings" element={<AdminSettingsScreen />} />
        <Route path="receipts" element={<AdminReceiptsScreen />} />
      </Route>

      <Route path="/home" element={user ? <UserMainLayout /> : <Navigate to="/login" replace />}>
        <Route index element={<UserHomeScreen />} />
        <Route path="shipments" element={<MyShipmentsScreen />} />
        <Route path="tracking" element={<LiveTrackingScreen />} />
        <Route path="support" element={<SupportCenterScreen />} />
        <Route path="about" element={<AboutUsScreen />} />
        <Route path="settings" element={<SettingsScreen />} />
        <Route path="notifications" element={<NotificationsScreen />} />
        <Route path="premium-services" element={<AllPremiumServicesScreen />} />
        <Route path="hubs" element={<AllHubsScreen />} />
        <Route path="reviews" element={<AllReviewsScreen />} />
        <Route path="add-charger" element={<AddChargerScreen />} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/splash" replace />} />
    </Routes>
  );
};

export default App;
