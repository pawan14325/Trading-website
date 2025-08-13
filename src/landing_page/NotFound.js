import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 ">
      <div className="text-center p-4 border rounded shadow-sm bg-light">
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h4 className="mb-3">Page Not Found</h4>
        <p className="text-muted">
          The page <code>{location.pathname}</code> you’re looking for doesn’t exist.
        </p>
        <div className="mt-4">
          <button
            className="btn btn-outline-secondary me-2"
            onClick={() => navigate(-1)}
          >
            ← Go Back
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate("/")}
          >
            🏠 Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
