import React from "react";
import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/admin/AdminLayout";

import ProtectedRoute from "./admin/ProtectedRoute";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminNavigation from "./pages/admin/AdminNavigation";
import AdminPages from "./pages/admin/AdminPages";

import DynamicPage from "./pages/DynamicPage";
import AdminTheme from "./pages/admin/AdminTheme";
import AdminGlobalTheme from "./pages/admin/AdminGlobalTheme";
import SocialSettings from "./pages/admin/SocialSettings";
import MediaLibraryPage from "./pages/admin/MediaLibraryPage";

const App = () => {
  return (
    <Routes>
      {/* PUBLIC */}

      <Route path="/" element={<MainLayout />}>
        <Route index element={<DynamicPage />} />

        <Route path=":slug" element={<DynamicPage />} />

        <Route path=":parent/:slug" element={<DynamicPage />} />
      </Route>

      {/* LOGIN */}

      <Route path="/admin/login" element={<AdminLogin />} />

      {/* ADMIN */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<div>Dashboard</div>} />

        <Route path="navigation" element={<AdminNavigation />} />
        <Route path="theme" element={<AdminTheme />} />
        <Route path="global-theme" element={<AdminGlobalTheme />} />
        <Route path="social-settings" element={<SocialSettings />} />
        <Route path="/admin/media" element={<MediaLibraryPage />} />
        <Route path="pages" element={<AdminPages />} />
      </Route>
    </Routes>
  );
};

export default App;
