import { Navigate } from "react-router-dom";
import { isUserLoggedIn } from "../../features/authentication/service/authenticationService";

export default function ProtectedRoute({ children }) {
  if (!isUserLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
