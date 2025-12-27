import React, { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext"; // Assumed exists
import Button from "../ui/Button";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext) || { cartItems: [] };
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b backdrop-blur-md bg-zenkai-dark/80 border-zenkai-border">
      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-7xl">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-transparent font-heading bg-clip-text bg-gradient-to-r from-zenkai-highlight to-white"
        >
          ZENKAI.
        </Link>

        {/* Desktop Links */}
        <div className="items-center hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? "text-zenkai-highlight"
                  : "text-zenkai-muted hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="items-center hidden gap-4 md:flex">
          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className="text-sm text-zenkai-highlight hover:underline"
                >
                  Admin Panel
                </Link>
              )}
              <Link
                to="/dashboard"
                className="text-sm text-zenkai-muted hover:text-white"
              >
                Dashboard
              </Link>
              <Button
                variant="ghost"
                onClick={logout}
                className="!px-3 !py-1 text-sm"
              >
                Logout
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button variant="outline" className="!px-4 !py-2 text-sm">
                Login
              </Button>
            </Link>
          )}
          <Link to="/cart" className="relative cursor-pointer">
            <span className="text-xl">🛒</span>
            {cartItems?.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-zenkai-accent text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b md:hidden bg-zenkai-primary border-zenkai-border"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-zenkai-muted hover:text-zenkai-highlight"
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="text-zenkai-muted"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="text-left text-red-400"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-zenkai-highlight"
                >
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
