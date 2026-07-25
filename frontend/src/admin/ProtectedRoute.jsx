import { Navigate } from "react-router-dom";
import { useGetAdminMeQuery } from "@/features/admin/adminApi";

export default function ProtectedRoute({ children }) {
  const { data, isLoading, isError } = useGetAdminMeQuery();

  if (isLoading) {
    return <div className="p-10 text-center">Checking authentication...</div>;
  }

  if (isError) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
