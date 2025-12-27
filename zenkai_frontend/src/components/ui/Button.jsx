import React from "react";
import { motion } from "framer-motion";

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseStyles =
    "px-6 py-3 rounded-md font-medium transition-all duration-300 flex items-center justify-center gap-2 tracking-wide disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-gradient-to-r from-zenkai-accent to-teal-700 hover:to-teal-600 text-white shadow-lg shadow-teal-900/20",
    outline:
      "border border-zenkai-highlight text-zenkai-highlight hover:bg-zenkai-highlight/10",
    ghost: "text-zenkai-muted hover:text-white hover:bg-white/5",
    danger:
      "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
