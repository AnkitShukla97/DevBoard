import { Navigate } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import LoginForm from "../features/auth/LoginForm";

export default function Login() {
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-dev-bg p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#22d3ee15,_transparent_50%)]" />
      <div className="relative z-10">
        <LoginForm />
      </div>
    </div>
  );
}
