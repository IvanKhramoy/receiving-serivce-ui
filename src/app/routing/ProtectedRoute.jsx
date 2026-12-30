import { Navigate, Outlet} from "react-router-dom";
import { useAuthStore } from "@/entities/user/model";

const ProtectedRoute = () => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  // replace replaces the current page in the browser history with
  // a new one, rather than adding it at the top; the back button doesn't work
  return <Outlet />;
}

export default ProtectedRoute;