import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./components/pages/Dashboard";
import Login from "./components/pages/Login";
import CompanyAdd from "./components/pages/CompanyAdd";
import CompanyList from "./components/pages/CompanyList";
import { getProjectReport } from "./services/api";
import ChangePassword from "./components/pages/ChangePassword";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/company/add"
        element={
          <ProtectedRoute>
            <Layout>
              <CompanyAdd />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/company/list"
        element={
          <ProtectedRoute>
            <Layout>
              <CompanyList />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/change-password"
        element={
          <ProtectedRoute>
            <Layout>
              <ChangePassword />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
