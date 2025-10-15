"use client";
import React, { useState, useEffect } from "react";
import { Briefcase, Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/app/provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LoginModal from "./LoginModal";

// Header Component
const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const { user, setOpenLoginModal, logout } = useAuth();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        isMenuOpen &&
        !target.closest(".mobile-menu") &&
        !target.closest(".menu-button")
      ) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Jobs", href: "/jobs" },
    { name: "About Us", href: "/about-us" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-gray-900/98 backdrop-blur-md border-b border-gray-800 shadow-lg shadow-emerald-500/5"
            : "bg-gray-900/95 backdrop-blur-sm border-b border-gray-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 group cursor-pointer">
              <div className="relative">
                <Briefcase className="w-6 h-6 text-emerald-400 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                <div className="absolute inset-0 bg-emerald-400 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>
              <span className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                Job Portal
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {menuItems.map((item, index) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setActiveLink(item.name)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                    activeLink === item.name
                      ? "text-emerald-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                  style={{
                    animation: `slideDown 0.5s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <span className="relative z-10">{item.name}</span>

                  {activeLink === item.name && (
                    <span className="absolute inset-0 bg-emerald-500/10 rounded-lg animate-fade-in"></span>
                  )}

                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
              ))}
            </nav>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {!user ? (
                <>
                  <button
                    onClick={() => setOpenLoginModal(true)}
                    className="relative text-white px-4 py-2 rounded-lg font-medium overflow-hidden group"
                  >
                    <span className="relative z-10 group-hover:text-emerald-400 transition-colors duration-300">
                      Login
                    </span>
                    <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                  </button>
                  <button className="relative bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-lg font-medium overflow-hidden group shadow-lg shadow-emerald-500/20">
                    <span className="relative z-10">Register</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                    <span className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></span>
                  </button>
                </>
              ) : (
                <div
                  onClick={() => (window.location.href = "/dashboard")}
                  className="flex items-center gap-3 cursor-pointer hover:bg-gray-800/60 px-3 py-2 rounded-lg transition"
                >
                  <Avatar className="h-8 w-8 border border-emerald-400/40">
                    <AvatarImage src={user.avatar_url} />
                    <AvatarFallback>{user.full_name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-white font-medium">
                    {user.full_name}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      logout();
                    }}
                    className="text-xs text-gray-400 hover:text-red-400 transition ml-2"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden menu-button p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all duration-300 group"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-emerald-400 transition-transform duration-300 group-hover:rotate-90" />
              ) : (
                <Menu className="w-6 h-6 text-emerald-400 transition-transform duration-300 group-hover:scale-110" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar Menu */}
      <div
        className={`mobile-menu fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 z-50 md:hidden transform transition-transform duration-500 ease-out shadow-2xl ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Decorative gradient */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-emerald-500/10 to-transparent"></div>

        {/* Menu Header */}
        <div className="relative p-6 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Briefcase className="w-7 h-7 text-emerald-400" />
                <div className="absolute inset-0 bg-emerald-400 blur-xl opacity-30"></div>
              </div>
              <span className="text-xl font-bold text-white">Job Portal</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors duration-300"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-6 space-y-2 overflow-y-auto h-[calc(100vh-200px)]">
          {menuItems.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => {
                setActiveLink(item.name);
                setIsMenuOpen(false);
              }}
              className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                activeLink === item.name
                  ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-400 border border-emerald-500/30"
                  : "text-gray-300 hover:bg-gray-800/50 hover:text-white border border-transparent"
              }`}
              style={{
                animation: isMenuOpen
                  ? `slideInRight 0.4s ease-out ${index * 0.08}s both`
                  : "none",
              }}
            >
              <div className="flex items-center justify-between">
                <span>{item.name}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    activeLink === item.name ? "rotate-0" : "-rotate-90"
                  }`}
                />
              </div>
            </Link>
          ))}
        </nav>

        {/* Mobile Auth Buttons */}
        <div
          className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-900 via-gray-900 to-transparent border-t border-gray-700/50"
          style={{
            animation: isMenuOpen
              ? "slideInRight 0.4s ease-out 0.5s both"
              : "none",
          }}
        >
          {!user ? (
            <>
              <div className="space-y-3">
                <button className="w-full text-white px-4 py-3 rounded-xl font-medium border border-gray-700 hover:bg-gray-800/50 hover:border-emerald-500/50 transition-all duration-300" onClick={() => setOpenLoginModal(true)}>
                  Login
                </button>
                <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105 transition-all duration-300">
                  Register
                </button>
              </div>
            </>
          ) : (
            <div
              onClick={() => (window.location.href = "/dashboard")}
              className="flex items-center gap-3 cursor-pointer hover:bg-gray-800/60 px-3 py-2 rounded-lg transition"
            >
              <Avatar className="h-8 w-8 border border-emerald-400/40">
                <AvatarImage src={user.avatar_url} />
                <AvatarFallback>{user.full_name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-white font-medium">{user.full_name}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  logout();
                }}
                className="text-xs text-gray-400 hover:text-red-400 transition ml-2"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>

      <LoginModal />
    </>
  );
};

export default Header;
