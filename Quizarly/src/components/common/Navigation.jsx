import React, { useState } from "react";
import { Menu, X, User, LogOut } from "lucide-react";

const Navigation = ({ currentPage, onPageChange, user, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b-2 border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => onPageChange("landing")}
              className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform"
              aria-label="Go to homepage"
            >
              🎯 Quizarly
            </button>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => onPageChange("explore")}
                className="hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Explore Quizzes
              </button>
              <button
                onClick={() => onPageChange("organizations")}
                className="hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Organizations
              </button>
              <button className="hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                About Us
              </button>
              <button className="hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Pricing
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onPageChange("dashboard")}
                  className="flex items-center space-x-2 hover:text-purple-600"
                >
                  <User size={20} />
                  <span>{user.name}</span>
                </button>
                <button
                  onClick={onLogout}
                  className="text-red-600 hover:text-red-700"
                  aria-label="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => onPageChange("login")}
                  className="text-purple-600 hover:text-purple-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => onPageChange("signup")}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:shadow-lg transform hover:scale-105 transition-all"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button
              onClick={() => {
                onPageChange("explore");
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium hover:text-purple-600 w-full text-left"
            >
              Explore Quizzes
            </button>
            <button
              onClick={() => {
                onPageChange("organizations");
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 text-base font-medium hover:text-purple-600 w-full text-left"
            >
              Organizations
            </button>
            {user ? (
              <>
                <button
                  onClick={() => {
                    onPageChange("dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base font-medium hover:text-purple-600 w-full text-left"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base font-medium text-red-600 w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    onPageChange("login");
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base font-medium hover:text-purple-600 w-full text-left"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    onPageChange("signup");
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base font-medium bg-purple-600 text-white rounded-md w-full text-left"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
