// src/components/ui/Card.js
import React from "react";

const Card = ({
  children,
  className = "",
  title,
  subtitle,
  icon,
  footer,
  ...props
}) => {
  return (
    <div
      className={`bg-gray-800 rounded-xl p-6 shadow-lg ${className}`}
      {...props}
    >
      {(title || icon) && (
        <div className="flex items-center mb-4">
          {icon && <div className="mr-3">{icon}</div>}
          <div>
            {title && <h2 className="text-xl font-semibold">{title}</h2>}
            {subtitle && <p className="text-gray-400 text-sm">{subtitle}</p>}
          </div>
        </div>
      )}
      <div>{children}</div>
      {footer && (
        <div className="mt-4 pt-4 border-t border-gray-700">{footer}</div>
      )}
    </div>
  );
};

export default Card;
