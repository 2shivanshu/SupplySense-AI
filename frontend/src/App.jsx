import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
<<<<<<< HEAD
import SignUpPage from './pages/SignUpPage';
=======
>>>>>>> 032f9d9b792d3b9b6dfb2b4f40876995b01186fc
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import Forecasting from './pages/Forecasting';
import Materials from './pages/Materials';
import Reports from './pages/Reports';
import Suppliers from './pages/Suppliers';
import Settings from './pages/Settings';

<<<<<<< HEAD
import InventoryOptimization from './pages/InventoryOptimization';

=======
>>>>>>> 032f9d9b792d3b9b6dfb2b4f40876995b01186fc
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

<<<<<<< HEAD
const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return user.role === 'admin' ? children : <Navigate to="/app/dashboard" replace />;
};

=======
>>>>>>> 032f9d9b792d3b9b6dfb2b4f40876995b01186fc
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
<<<<<<< HEAD
        <Route path="/signup" element={<SignUpPage />} />
=======
>>>>>>> 032f9d9b792d3b9b6dfb2b4f40876995b01186fc
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="forecasting" element={<Forecasting />} />
<<<<<<< HEAD
          <Route path="inventory" element={<InventoryOptimization />} />
          <Route path="materials" element={<Materials />} />
          <Route path="reports" element={<Reports />} />
          <Route path="suppliers" element={<AdminRoute><Suppliers /></AdminRoute>} />
          <Route path="settings" element={<AdminRoute><Settings /></AdminRoute>} />
=======
          <Route path="materials" element={<Materials />} />
          <Route path="reports" element={<Reports />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="settings" element={<Settings />} />
>>>>>>> 032f9d9b792d3b9b6dfb2b4f40876995b01186fc
          <Route index element={<Navigate to="/app/dashboard" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
