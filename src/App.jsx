import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Home from './app/Home';
import GetStarted from './app/GetStarted';
import OrderForm from './app/OrderForm';
import OrderSuccess from './app/OrderSuccess';
import ContactForm from './app/ContactForm';
import MessageSuccess from './app/MessageSuccess';
import Login from './app/auth/Login';
import Register from './app/auth/Register';
import UnderReview from './app/auth/UnderReview';
import Approved from './app/auth/Approved';
import Dashboard from './app/dashboard/Dashboard';
import ErrorPage from './app/ErrorPage';

// 1. New component to handle the animation logic
function AnimatedRoutes() {
  const location = useLocation();

  return (
    /* mode="wait" ensures the old page fades out completely before the new one slides in */
    <AnimatePresence mode="wait">
      {/* Critical: You MUST pass location and a unique key to Routes for animations to trigger */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="/order" element={<OrderForm />} />
        <Route path="/order/success" element={<OrderSuccess />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/contact/success" element={<MessageSuccess />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/under-review" element={<UnderReview />} />
        <Route path="/auth/approved" element={<Approved />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-white">
          <Navbar />
          <main className="flex-grow">
            {/* 2. Call the animated component here */}
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;