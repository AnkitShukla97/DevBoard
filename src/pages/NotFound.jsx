import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <FileQuestion className="mb-4 h-16 w-16 text-dev-muted" />
      <h1 className="font-mono text-4xl font-bold text-dev-accent">404</h1>
      <p className="mt-2 text-dev-muted">Route not found — like a broken import.</p>
      <Link to="/dashboard" className="btn-primary mt-6">
        Back to dashboard
      </Link>
    </div>
  );
}
