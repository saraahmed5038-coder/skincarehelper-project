import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard';
import SkinTest from './pages/SkinTest';
import Products from './pages/Products';
import Routine from './pages/Routine';
import Progress from './pages/Progress';
import WeatherInsights from './pages/WeatherInsights';
import Recommendations from './pages/Recommendations';

function AppLayout({ children }) {
  return (
    <div className="flex bg-slate-50 min-h-screen font-sans">
      <Navbar />
      <main className="flex-1 p-8 ml-[17rem]">
        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
          <Route path="/skin-test" element={<ProtectedRoute><AppLayout><SkinTest /></AppLayout></ProtectedRoute>} />
          <Route path="/products" element={<ProtectedRoute><AppLayout><Products /></AppLayout></ProtectedRoute>} />
          <Route path="/routine" element={<ProtectedRoute><AppLayout><Routine /></AppLayout></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><AppLayout><Progress /></AppLayout></ProtectedRoute>} />
          <Route path="/weather" element={<ProtectedRoute><AppLayout><WeatherInsights /></AppLayout></ProtectedRoute>} />
          <Route path="/recommendations" element={<ProtectedRoute><AppLayout><Recommendations /></AppLayout></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
