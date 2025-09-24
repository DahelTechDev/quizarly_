import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut } from "lucide-react";
import quizarlyLogo from "../../assets/quizarly_logo_site.png";

const Navigation = ({ user, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b-2 border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" aria-label="Go to homepage">
              <img
                src={quizarlyLogo}
                alt="Quizarly Logo"
                className="h-10 w-auto cursor-pointer"
              />
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link
                to="/explore"
                className="hover:text-purple-600 cursor-pointer px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Explore Quizzes
              </Link>
              <Link
                to="/organizations"
                className="hover:text-purple-600 cursor-pointer px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Organizations
              </Link>
              {/* <button className="hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                About Us
              </button> */}
              <Link
                to="/pricing"
                className="hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Pricing
              </Link>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigate("/dashboard")}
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
                <Link
                  to="/login"
                  className="text-purple-600 hover:text-purple-700 cursor-pointer px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="cursor-pointer bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:shadow-lg transform hover:scale-105 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden">
            <button
              className="cursor-pointer"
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
            <Link
              to="/explore"
              onClick={() => {
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 text-base cursor-pointer font-medium hover:text-purple-600 w-full text-left"
            >
              Explore Quizzes
            </Link>
            <Link
              to="/organizations"
              onClick={() => {
                setMobileMenuOpen(false);
              }}
              className="block px-3 py-2 cursor-pointer text-base font-medium hover:text-purple-600 w-full text-left"
            >
              Organizations
            </Link>
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => {
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base font-medium hover:text-purple-600 w-full text-left"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base cursor-pointer font-medium text-red-600 w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => {
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base font-medium hover:text-purple-600 w-full text-left"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => {
                    setMobileMenuOpen(false);
                  }}
                  className="block px-3 py-2 text-base cursor-pointer font-medium bg-purple-600 text-white rounded-md w-full text-left"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
