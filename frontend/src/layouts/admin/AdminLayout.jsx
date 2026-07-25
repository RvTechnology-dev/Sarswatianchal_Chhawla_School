import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useLogoutAdminMutation } from "@/features/admin/adminApi";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [logoutAdmin] = useLogoutAdminMutation();

  const handleLogout = async () => {
    try {
      await logoutAdmin().unwrap();

      navigate("/admin/login", {
        replace: true,
      });
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="h-screen flex bg-gray-100 overflow-hidden">
      {/* ================= SIDEBAR ================= */}

      <aside
        className="
          w-64
          bg-teal-800
          text-white
          p-6
          flex
          flex-col
          fixed
          top-0
          left-0
          h-screen
          overflow-y-auto
        "
      >
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

        <nav className="flex flex-col gap-4 flex-1">
          <NavLink to="/admin/dashboard" className="hover:text-teal-200">
            Dashboard
          </NavLink>

          <NavLink to="/admin/navigation" className="hover:text-teal-200">
            Navigation
          </NavLink>

          <NavLink to="/admin/pages" className="hover:text-teal-200">
            Pages
          </NavLink>

          <NavLink to="/admin/media" className="hover:text-teal-200">
            Media Library
          </NavLink>
          <NavLink to="/admin/theme">Theme</NavLink>
          <NavLink to="/admin/global-theme">Global Theme</NavLink>
          <NavLink to="/admin/social-settings">Social Settings</NavLink>
        </nav>
        <button
          onClick={handleLogout}
          className="
    mt-auto
    bg-red-600
    hover:bg-red-700
    text-white
    px-4
    py-2
    rounded
    transition
  "
        >
          Logout
        </button>
      </aside>

      {/* ================= CONTENT ================= */}

      <main
        className="
          flex-1
          ml-64
          p-8
          h-screen
          overflow-y-auto
        "
      >
        <Outlet />
      </main>
    </div>
  );
}
