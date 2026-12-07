import { Navigate, Outlet } from 'react-router';
import { useUserStore } from '../stores/userStore';

function RequireAuth() {
  const token = useUserStore((state) => state.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default RequireAuth;