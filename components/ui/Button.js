// src/components/ui/Button.js
import React from "react";
import { FaSpinner } from "react-icons/fa";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary", // primary, secondary, outline, text
  size = "md", // sm, md, lg
  isLoading = false,
  disabled = false,
  className = "",
  ...props
}) => {
  const baseClasses =
    "rounded-lg font-medium transition-all focus:outline-none";

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:from-fuchsia-600 hover:to-purple-700 text-white",
    secondary: "bg-gray-800 hover:bg-gray-700 text-white",
    outline: "border border-gray-600 hover:bg-gray-800 text-gray-200",
    text: "text-gray-300 hover:text-white hover:bg-gray-800",
  };

  const sizeClasses = {
    sm: "text-sm px-3 py-1.5",
    md: "px-4 py-2",
    lg: "text-lg px-6 py-3",
  };

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${isLoading || disabled ? "opacity-70 cursor-not-allowed" : ""}
    ${className}
  `;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isLoading || disabled}
      className={classes}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center justify-center">
          <FaSpinner className="animate-spin mr-2" />
          {children}
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
