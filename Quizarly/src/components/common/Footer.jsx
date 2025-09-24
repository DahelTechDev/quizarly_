import React from "react";
import { Link } from "react-router-dom";
import quizarlyLogo from "../../assets/quizarly_logo_site.png";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Link to="/" aria-label="Go to homepage">
              <img
                className="h-10 w-auto cursor-pointer"
                src={quizarlyLogo}
                alt="Quizarly Logo"
              />
            </Link>
            <p className="text-gray-500 text-base">
              The ultimate platform for creating, sharing, and taking quizzes.
            </p>
            <div className="flex space-x-6">
              <a
                href="https://web.facebook.com/quizarly"
                className="text-gray-400 hover:text-gray-500"
              >
                <span className="sr-only">Facebook</span>
                <Facebook />
              </a>
              <a
                href="https://www.instagram.com/quizarly"
                className="text-gray-400 hover:text-gray-500"
              >
                <span className="sr-only">Instagram</span>
                <Instagram />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Twitter</span>
                <Twitter />
              </a>
              <a
                href="/https://www.linkedin.com/company/quizarly/"
                className="text-gray-400 hover:text-gray-500"
              >
                <span className="sr-only">LinkedIn</span>
                <Linkedin />
              </a>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-bold text-white tracking-wider uppercase">
                  Solutions
                </h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link
                      to="/explore"
                      className="text-base text-gray-500 hover:text-white cursor-pointer"
                    >
                      Explore
                    </Link>
                  </li>
                  <li>
                    <strong>
                      <Link
                        to="/organizations"
                        className=" text-base text-gray-500 hover:text-white cursor-pointer"
                      >
                        For Organizations
                      </Link>
                    </strong>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-white text-bold tracking-wider uppercase">
                  Support
                </h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link
                      to="/pricing"
                      className="text-base text-gray-500 hover:text-white cursor-pointer"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="text-base text-gray-500 hover:text-white cursor-pointer"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm text-white font-bold tracking-wider uppercase">
                  Company
                </h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link
                      to="/about"
                      className="text-base text-gray-500 hover:text-white cursor-pointer"
                    >
                      About Us
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-bold text-white tracking-wider uppercase">
                  Legal
                </h3>
                <ul className="mt-4 space-y-4">
                  <li>
                    <Link
                      to="/privacy"
                      className="text-base text-gray-500 hover:text-white cursor-pointer"
                    >
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms"
                      className="text-base text-gray-500 hover:text-white cursor-pointer"
                    >
                      Terms
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-base text-gray-400 xl:text-center">
            &copy; {new Date().getFullYear()} Quizarly. All rights reserved.
            Built by Dahel Technologies
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
