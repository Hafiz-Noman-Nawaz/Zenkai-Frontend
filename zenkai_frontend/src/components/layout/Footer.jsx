import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="pt-16 pb-8 border-t bg-zenkai-dark border-zenkai-border">
      <div className="px-6 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 mb-12 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="mb-4 text-2xl font-bold text-white font-heading">
              ZENKAI.
            </h2>
            <p className="text-sm leading-relaxed text-zenkai-muted">
              Discover your inner strength through our curated collection of
              anime-inspired artifacts and lifestyle accessories.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 font-medium text-white">Shop</h3>
            <ul className="space-y-2 text-sm text-zenkai-muted">
              <li>
                <Link
                  to="/shop"
                  className="transition-colors hover:text-zenkai-highlight"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?cat=jewelry"
                  className="transition-colors hover:text-zenkai-highlight"
                >
                  Jewelry
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?cat=apparel"
                  className="transition-colors hover:text-zenkai-highlight"
                >
                  Apparel
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-medium text-white">Support</h3>
            <ul className="space-y-2 text-sm text-zenkai-muted">
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-zenkai-highlight"
                >
                  Track Order
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-zenkai-highlight"
                >
                  Shipping Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="transition-colors hover:text-zenkai-highlight"
                >
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter (Visual Only) */}
          <div>
            <h3 className="mb-4 font-medium text-white">Stay Updated</h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 text-sm border rounded bg-zenkai-primary border-zenkai-border focus:outline-none focus:border-zenkai-highlight"
              />
              <button className="px-4 py-2 text-sm text-white transition-colors rounded bg-zenkai-accent hover:bg-teal-700">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 text-xs text-center border-t border-zenkai-border text-zenkai-muted">
          &copy; {new Date().getFullYear()} Zenkai Store. All rights reserved.
          Designed for the Elite.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
