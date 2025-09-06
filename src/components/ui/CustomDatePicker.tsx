import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface CustomDatePickerProps {
  value?: string;
  onChange: (date: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  minDate?: string;
  maxDate?: string;
  label?: string;
  description?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  'aria-label'?: string;
  'aria-describedby'?: string;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  value = '',
  onChange,
  placeholder = 'اختر التاريخ',
  className = '',
  disabled = false,
  required = false,
  minDate,
  maxDate,
  label,
  description,
  error,
  size = 'md',
  variant = 'default',
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value) : null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sizeClasses = {
    sm: 'px-2 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base'
  };

  const variantClasses = {
    default: {
      border: 'border-secondary/50 dark:border-dark-secondary/50',
      focus: 'focus:ring-primary focus:border-primary',
      text: 'text-text dark:text-dark-text'
    },
    primary: {
      border: 'border-primary/30 dark:border-primary/30',
      focus: 'focus:ring-primary focus:border-primary',
      text: 'text-text dark:text-dark-text'
    },
    success: {
      border: 'border-green-300 dark:border-green-600',
      focus: 'focus:ring-green-500 focus:border-green-500',
      text: 'text-text dark:text-dark-text'
    },
    warning: {
      border: 'border-yellow-300 dark:border-yellow-600',
      focus: 'focus:ring-yellow-500 focus:border-yellow-500',
      text: 'text-text dark:text-dark-text'
    },
    error: {
      border: 'border-red-300 dark:border-red-600',
      focus: 'focus:ring-red-500 focus:border-red-500',
      text: 'text-text dark:text-dark-text'
    }
  };

  const currentVariant = variantClasses[variant];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update current month when value changes
  useEffect(() => {
    if (value) {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        setSelectedDate(date);
        setCurrentMonth(date);
      }
    } else {
      setSelectedDate(null);
    }
  }, [value]);

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const today = new Date();
    const minDateObj = minDate ? new Date(minDate) : null;
    const maxDateObj = maxDate ? new Date(maxDate) : null;
    
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const isCurrentMonth = date.getMonth() === month;
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = selectedDate ? date.toDateString() === selectedDate.toDateString() : false;
      const isDisabled = (minDateObj && date < minDateObj) || (maxDateObj && date > maxDateObj);
      
      days.push({
        date,
        isCurrentMonth,
        isToday,
        isSelected,
        isDisabled
      });
    }
    
    return days;
  }, [currentMonth, selectedDate, minDate, maxDate]);

  const handleDateSelect = (date: Date) => {
    if (date) {
      const dateString = date.toISOString().split('T')[0];
      setSelectedDate(date);
      onChange(dateString);
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setSelectedDate(null);
    onChange('');
    setIsOpen(false);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'prev') {
        newMonth.setMonth(prev.getMonth() - 1);
      } else {
        newMonth.setMonth(prev.getMonth() + 1);
      }
      return newMonth;
    });
  };

  const formatDisplayDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const monthNames = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
  ];

  const dayNames = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

  const inputElement = (
    <div className="relative">
      <input
        ref={inputRef}
        type="text"
        value={formatDisplayDate(selectedDate)}
        placeholder={placeholder}
        readOnly
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        onClick={() => !disabled && setIsOpen(true)}
        className={`
          w-full ${sizeClasses[size]}
          ${currentVariant.border}
          ${currentVariant.focus}
          ${currentVariant.text}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          rounded-md bg-background dark:bg-dark-background
          placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary
          focus:outline-none focus:ring-2 focus:ring-offset-2
          ${error ? 'border-red-500 focus:ring-red-500' : ''}
          ${className}
        `}
      />
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
        <Calendar className="w-4 h-4 text-text-secondary dark:text-dark-text-secondary" />
        {selectedDate && !disabled && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleClear();
            }}
            className="p-1 hover:bg-foreground dark:hover:bg-dark-foreground rounded-full transition-colors"
          >
            <X className="w-3 h-3 text-text-secondary dark:text-dark-text-secondary" />
          </button>
        )}
      </div>
    </div>
  );

  const calendarElement = isOpen && (
    <div className="absolute z-50 mt-1 bg-real-background dark:bg-dark-real-background border border-foreground dark:border-dark-foreground rounded-lg shadow-lg p-4 min-w-[320px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => navigateMonth('prev')}
          className="p-2 hover:bg-foreground dark:hover:bg-dark-foreground rounded-md transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-text dark:text-dark-text" />
        </button>
        
        <h3 className="text-lg font-semibold text-text dark:text-dark-text">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        
        <button
          type="button"
          onClick={() => navigateMonth('next')}
          className="p-2 hover:bg-foreground dark:hover:bg-dark-foreground rounded-md transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-text dark:text-dark-text" />
        </button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map(day => (
          <div key={day} className="text-center text-xs font-medium text-text-secondary dark:text-dark-text-secondary py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => (
          <button
            key={index}
            type="button"
            onClick={() => !day.isDisabled && handleDateSelect(day.date)}
            disabled={day.isDisabled}
            className={`
              w-8 h-8 text-sm rounded-md transition-colors
              ${day.isCurrentMonth ? 'text-text dark:text-dark-text' : 'text-text-secondary dark:text-dark-text-secondary'}
              ${day.isToday ? 'bg-primary/10 text-primary font-semibold' : ''}
              ${day.isSelected ? 'bg-primary text-white font-semibold' : ''}
              ${day.isDisabled ? 'opacity-30 cursor-not-allowed' : 'hover:bg-foreground dark:hover:bg-dark-foreground cursor-pointer'}
              ${!day.isCurrentMonth ? 'opacity-50' : ''}
            `}
          >
            {day.date.getDate()}
          </button>
        ))}
      </div>

      {/* Today button */}
      <div className="mt-4 pt-4 border-t border-foreground dark:border-dark-foreground">
        <button
          type="button"
          onClick={() => handleDateSelect(new Date())}
          className="w-full py-2 px-4 text-sm font-medium text-primary hover:bg-primary/10 rounded-md transition-colors"
        >
          اليوم
        </button>
      </div>
    </div>
  );

  if (!label && !description) {
    return (
      <div ref={containerRef} className="relative">
        {inputElement}
        {calendarElement}
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text dark:text-dark-text">
          {label}
          {required && <span className="text-red-500 mr-1">*</span>}
        </label>
      )}
      
      <div ref={containerRef} className="relative">
        {inputElement}
        {calendarElement}
      </div>
      
      {description && (
        <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
          {description}
        </p>
      )}
      
      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default CustomDatePicker;
