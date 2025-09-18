import React from "react";

const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Please log in to access this page.
      </div>
    );
  }
  return children;
};

export default ProtectedRoute;
