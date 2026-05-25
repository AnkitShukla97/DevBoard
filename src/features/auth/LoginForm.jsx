import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Code2, Github, Loader2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loginAsync } from "./authSlice";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useAppDispatch();
  const loading = useAppSelector((s) => s.auth.loading);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await dispatch(loginAsync(email, password));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  const quickLogin = () => {
    setEmail("dev@github.com");
    setPassword("demo");
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-dev-accent/20">
          <Code2 className="h-8 w-8 text-dev-accent" />
        </div>
        <h1 className="font-mono text-2xl font-bold text-dev-text">DevBoard</h1>
        <p className="mt-2 text-sm text-dev-muted">
          Your personal developer productivity hub — built for portfolios, not generic todos.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-4">
        {error && (
          <p className="rounded-lg bg-dev-danger/10 px-3 py-2 text-sm text-dev-danger">{error}</p>
        )}
        <div>
          <label className="mb-1 block text-xs font-medium text-dev-muted">Email</label>
          <input
            type="email"
            className="input"
            placeholder="you@dev.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-dev-muted">Password</label>
          <input
            type="password"
            className="input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}
        </button>
        <button type="button" className="btn-ghost w-full text-xs" onClick={quickLogin}>
          <Github className="h-4 w-4" />
          Use demo credentials
        </button>
        <p className="text-center text-xs text-dev-muted">
          Demo mode — any email works. Data persists in localStorage.
        </p>
      </form>
    </div>
  );
}
