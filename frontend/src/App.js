import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import StoreOwnerDashboard from "./pages/StoreOwnerDashboard";
import StoreList from "./pages/StoreList";
import AddStoreOwner from "./pages/AddStoreOwner";
import AddStore from "./pages/AddStore";
import Navbar from "./components/Navbar";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
}

function App() {
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    function handleStorageChange() {
      setRole(localStorage.getItem("role") || "");
      setLoggedIn(!!localStorage.getItem("token"));
    }
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Router>
      {loggedIn && <Navbar role={role} />}
      <Routes>
        <Route path="/" element={loggedIn ? <Navigate to="/stores" /> : <Login />} />
        <Route path="/signup" element={loggedIn ? <Navigate to="/stores" /> : <Signup />} />
        <Route path="/admin/dashboard" element={
          <PrivateRoute>{role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/" />}</PrivateRoute>}
        />
        <Route path="/admin/add-owner" element={
          <PrivateRoute>{role === "ADMIN" ? <AddStoreOwner /> : <Navigate to="/" />}</PrivateRoute>}
        />
        <Route path="/admin/add-store" element={
          <PrivateRoute>{role === "ADMIN" ? <AddStore /> : <Navigate to="/" />}</PrivateRoute>}
        />
        <Route path="/owner/dashboard" element={
          <PrivateRoute>{role === "OWNER" ? <StoreOwnerDashboard /> : <Navigate to="/" />}</PrivateRoute>}
        />
        <Route path="/stores" element={
          <PrivateRoute><StoreList /></PrivateRoute>
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
