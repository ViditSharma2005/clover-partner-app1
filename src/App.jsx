import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ProtectedLayout } from './components/ProtectedLayout';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Otp } from './pages/Otp';
import { Profile } from './pages/Profile';
import { Earnings } from './pages/Earnings';

import { HelpSupport } from './pages/HelpSupport';
import { IdCardRequest } from './pages/IdCardRequest';
import { FloatingCash } from './pages/FloatingCash';
import { PayoutSettings } from './pages/PayoutSettings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Application Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />

        {/* Secure Application Routes nested natively inside generic UI Context blocks */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/earnings" element={<Earnings />} />
          </Route>
          
          {/* Sub-pages outside the bottom bar layout */}
          <Route path="/profile/help" element={<HelpSupport />} />
          <Route path="/profile/id-card" element={<IdCardRequest />} />
          <Route path="/profile/floating-cash" element={<FloatingCash />} />
          <Route path="/profile/payout-settings" element={<PayoutSettings />} />
        </Route>

        {/* Global Fallback directly mapping generically matching root to defaults efficiently */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
