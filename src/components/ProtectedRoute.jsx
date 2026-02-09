import { Navigate } from 'react-router-dom';
import { getUserSession } from '../utils/auth';

export default function ProtectedRoute({ children }) {
  const user = getUserSession();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
