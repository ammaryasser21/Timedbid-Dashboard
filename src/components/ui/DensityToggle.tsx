import React from 'react';
import { List, LayoutList } from 'lucide-react';

interface DensityToggleProps {
  compact: boolean;
  onChange: (compact: boolean) => void;
  className?: string;
  title?: string;
}

const DensityToggle: React.FC<DensityToggleProps> = ({ compact, onChange, className = '', title = 'تبديل الكثافة' }) => {
  return (
    <div className={`inline-flex items-center rounded-md border border-foreground dark:border-dark-foreground bg-background dark:bg-dark-background ${className}`} title={title}>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`px-2 py-1 text-xs rounded-l-md ${!compact ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-text-secondary dark:text-dark-text-secondary hover:bg-foreground dark:hover:bg-dark-foreground'}`}
        aria-pressed={!compact}
        aria-label="وضع عادي"
      >
        <List className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`px-2 py-1 text-xs rounded-r-md ${compact ? 'bg-primary/10 text-primary dark:bg-primary/20' : 'text-text-secondary dark:text-dark-text-secondary hover:bg-foreground dark:hover:bg-dark-foreground'}`}
        aria-pressed={compact}
        aria-label="وضع مضغوط"
      >
        <LayoutList className="w-4 h-4" />
      </button>
    </div>
  );
};

export default DensityToggle;
