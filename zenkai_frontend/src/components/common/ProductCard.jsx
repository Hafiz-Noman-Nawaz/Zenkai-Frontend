import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  // Construct image URL or use a fallback
  const imageUrl =
    product.images && product.images.length > 0
      ? `http://localhost:5000${product.images[0]}`
      : null;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="overflow-hidden transition-colors border group bg-zenkai-primary rounded-xl border-zenkai-border hover:border-zenkai-highlight/50"
    >
      <Link to={`/product/${product._id}`}>
        <div className="relative h-64 overflow-hidden bg-zenkai-dark">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-zenkai-dark to-slate-800">
              <span className="text-sm tracking-wider text-zenkai-muted">
                ZENKAI
              </span>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 transition-all bg-black/20 group-hover:bg-transparent" />
        </div>

        <div className="p-4">
          <p className="mb-1 text-xs font-semibold tracking-wider uppercase text-zenkai-highlight">
            {product.category}
          </p>
          <h3 className="mb-2 text-lg font-medium text-white truncate transition-colors group-hover:text-zenkai-highlight">
            {product.name}
          </h3>
          <p className="text-zenkai-muted">${product.price.toFixed(2)}</p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
