import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import HomeLayout from "./layouts/HomeLayout";

import Home from "./components/Home";
import LoginForm from "./components/LoginForm";
import RegistrationForm from "./components/RegistrationForm";

import RequestList from "./components/RequestList"; // User
import RequestDetails from "./components/RequestDetails";
import CompletedRequests from "./components/CompletedRequests";
import RequestForm from "./components/RequestForm";

import StaffRequests from "./components/StaffRequests"; // Staff
import AdminRequests from "./components/AdminRequests"; // Admin

import PrivateRoute from "./components/PrivateRoute"; // Role-based route

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Main = () => {
  return (
    <>
      <ToastContainer position="top-right" autoClose={1500} />

      <BrowserRouter>
        <Routes>
          {/* -------- ROUTES WITH NAVBAR + FOOTER -------- */}
          <Route element={<HomeLayout />}>
            {/* User */}
            <Route
              path="/requests"
              element={
                <PrivateRoute allowedRoles={["user"]}>
                  <RequestList />
                </PrivateRoute>
              }
            />
            <Route
              path="/requests/completed"
              element={
                <PrivateRoute allowedRoles={["user"]}>
                  <CompletedRequests />
                </PrivateRoute>
              }
            />

            {/* Staff */}
            <Route
              path="/staff/requests"
              element={
                <PrivateRoute allowedRoles={["staff"]}>
                  <StaffRequests />
                </PrivateRoute>
              }
            />

            {/* Admin */}
            <Route
              path="/admin/requests"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <AdminRequests />
                </PrivateRoute>
              }
            />
          </Route>

          {/* -------- ROUTES WITHOUT NAVBAR + FOOTER -------- */}
          <Route
            path="/requests/new"
            element={
              <PrivateRoute allowedRoles={["user"]}>
                <RequestForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/requests/:id"
            element={
              <PrivateRoute allowedRoles={["user", "staff", "admin"]}>
                <RequestDetails />
              </PrivateRoute>
            }
          />

          {/* -------- PUBLIC ROUTES -------- */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegistrationForm />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

createRoot(document.getElementById("root")).render(<Main />);
