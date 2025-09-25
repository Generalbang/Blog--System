import { Navigate } from "react-router-dom";
import { GlobalState } from "../context/Context";

// eslint-disable-next-line react/prop-types
const RoleBasedRoute = ({ children, allowedRoles }) => {
  const { authState } = GlobalState();
  const userRole = authState.user?.role;

  if (!authState.isAuthenticated) {
    return <Navigate to='/login' replace />;
  }

  // eslint-disable-next-line react/prop-types
  if (!allowedRoles.includes(userRole)) {
    return <Navigate to='/unauthorized' replace />;
  }

  return children;
};

export default RoleBasedRoute;
