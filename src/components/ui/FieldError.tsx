import React from 'react';

interface FieldErrorProps {
  /** Connect to input via aria-describedby */
  id?: string;
  message?: string | null;
  className?: string;
}

/** Single-line validation message directly under a field */
const FieldError: React.FC<FieldErrorProps> = ({ id, message, className = '' }) => {
  if (!message) return null;
  return (
    <p
      id={id}
      className={`mt-1 text-xs text-red-600 dark:text-red-400 ${className}`}
      role="alert"
    >
      {message}
    </p>
  );
};

export default FieldError;
