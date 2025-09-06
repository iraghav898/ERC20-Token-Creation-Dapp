// src/components/ui/Input.js
import React from "react";

const Input = ({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  helperText,
  className = "",
  required = false,
  ...props
}) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-400 mb-2"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`
          w-full bg-gray-900 border ${
            error ? "border-red-500" : "border-gray-700"
          } 
          rounded-lg px-4 py-2 
          focus:outline-none focus:ring-2 ${
            error ? "focus:ring-red-500" : "focus:ring-fuchsia-500"
          }
        `}
        required={required}
        {...props}
      />
      {(error || helperText) && (
        <p
          className={`mt-1 text-sm ${error ? "text-red-500" : "text-gray-400"}`}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default Input;
