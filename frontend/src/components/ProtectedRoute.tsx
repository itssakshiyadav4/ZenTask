import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // ❌ Not logged in → go to Auth page
    return <Navigate to="/auth" replace />;
  }

  // ✅ Logged in → show the page
  return <>{children}</>;
};

export default ProtectedRoute;
