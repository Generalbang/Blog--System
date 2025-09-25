import { Navigate } from "react-router-dom";
import { GlobalState } from "../context/Context";
// import Loader from "./ui/Loader";

// eslint-disable-next-line react/prop-types
const ProtectedRoute = ({ children }) => {
  const { authState, loading } = GlobalState();
  console.log(loading);

  // if (loading) {
  //   // You can show a loading spinner or message here
  //   return <Loader />;
  // }

  if (!authState.isAuthenticated) {
    return <Navigate to='/login' replace />;
  }

  return children;
};

export default ProtectedRoute;
