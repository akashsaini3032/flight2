import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';
import { useSelector } from 'react-redux';

const App = () => {
  const { token, isAdmin } = useSelector(state => state.user || {});

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Admin route only accessible if user is admin */}
        {isAdmin && token && (
          <Route path="/admin" element={<AdminDashboard />} />
        )}
      </Routes>
    </BrowserRouter>
  );
};

export default App;

