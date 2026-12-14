import { Navigate } from "react-router-dom";
import { isUserLoggedIn } from "../../features/Authentication/service/authenticationService";

export default function ProtectedRoute({ children }) {
  if (!isUserLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
