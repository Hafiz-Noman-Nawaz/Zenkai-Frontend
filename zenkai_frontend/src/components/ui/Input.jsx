import React from "react";

const Input = ({ label, type = "text", error, ...props }) => {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="block text-sm font-medium text-zenkai-muted">
          {label}
        </label>
      )}
      <input
        type={type}
        className={`w-full bg-zenkai-primary border ${
          error ? "border-red-500" : "border-zenkai-border"
        } 
        rounded-md px-4 py-3 text-zenkai-text placeholder-zenkai-muted/50 focus:outline-none focus:border-zenkai-highlight transition-colors`}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
};

export default Input;
