import React, { forwardRef } from 'react';
import { Check } from 'lucide-react';

interface CustomCheckboxProps {
  id?: string;
  name?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  className?: string;
  labelClassName?: string;
  required?: boolean;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

const CustomCheckbox = forwardRef<HTMLInputElement, CustomCheckboxProps>(
  ({
    id,
    name,
    checked,
    onChange,
    disabled = false,
    label,
    description,
    size = 'md',
    variant = 'default',
    className = '',
    labelClassName = '',
    required = false,
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedBy,
    ...props
  }, ref) => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6'
    };

    const iconSizes = {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-5 h-5'
    };

    const variantClasses = {
      default: {
        unchecked: 'border-secondary/50 dark:border-dark-secondary/50 bg-background dark:bg-dark-background',
        checked: 'border-primary bg-primary text-white',
        focus: 'focus:ring-primary focus:ring-2 focus:ring-offset-2'
      },
      primary: {
        unchecked: 'border-primary/30 dark:border-primary/30 bg-background dark:bg-dark-background',
        checked: 'border-primary bg-primary text-white',
        focus: 'focus:ring-primary focus:ring-2 focus:ring-offset-2'
      },
      success: {
        unchecked: 'border-green-300 dark:border-green-600 bg-background dark:bg-dark-background',
        checked: 'border-green-500 bg-green-500 text-white',
        focus: 'focus:ring-green-500 focus:ring-2 focus:ring-offset-2'
      },
      warning: {
        unchecked: 'border-yellow-300 dark:border-yellow-600 bg-background dark:bg-dark-background',
        checked: 'border-yellow-500 bg-yellow-500 text-white',
        focus: 'focus:ring-yellow-500 focus:ring-2 focus:ring-offset-2'
      },
      error: {
        unchecked: 'border-red-300 dark:border-red-600 bg-background dark:bg-dark-background',
        checked: 'border-red-500 bg-red-500 text-white',
        focus: 'focus:ring-red-500 focus:ring-2 focus:ring-offset-2'
      }
    };

    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.checked);
    };

    const checkboxElement = (
      <div className="relative inline-flex items-center">
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          name={name}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          required={required}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          className="sr-only"
          {...props}
        />
        <div
          className={`
            ${sizeClasses[size]}
            ${variantClasses[variant].unchecked}
            ${checked ? variantClasses[variant].checked : ''}
            ${variantClasses[variant].focus}
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            border-2 rounded-md transition-all duration-200 ease-in-out
            flex items-center justify-center
            hover:border-primary/60 dark:hover:border-primary/60
            ${className}
          `}
          onClick={() => !disabled && onChange(!checked)}
          role="checkbox"
          aria-checked={checked}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              if (!disabled) {
                onChange(!checked);
              }
            }
          }}
        >
          {checked && (
            <Check 
              className={`${iconSizes[size]} transition-all duration-200 ease-in-out`}
              strokeWidth={2.5}
            />
          )}
        </div>
      </div>
    );

    if (!label && !description) {
      return checkboxElement;
    }

    return (
      <div className="flex items-start gap-3">
        {checkboxElement}
        <div className="flex-1 min-w-0">
          {label && (
            <label
              htmlFor={checkboxId}
              className={`
                block text-sm font-medium cursor-pointer select-none
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:text-primary dark:hover:text-primary'}
                text-text dark:text-dark-text
                transition-colors duration-200
                ${labelClassName}
              `}
            >
              {label}
              {required && <span className="text-red-500 mr-1">*</span>}
            </label>
          )}
          {description && (
            <p className={`
              mt-1 text-xs
              ${disabled ? 'opacity-50' : ''}
              text-text-secondary dark:text-dark-text-secondary
            `}>
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }
);

CustomCheckbox.displayName = 'CustomCheckbox';

export default CustomCheckbox;
