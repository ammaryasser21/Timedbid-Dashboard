import React, { createContext, useContext } from 'react';

type PropsWithChildren<C = {}> = React.PropsWithChildren<C> & { className?: string };

const cx = (...classes: Array<string | undefined | false>) => classes.filter(Boolean).join(' ');

// Density context
const TableDensityContext = createContext<{ compact: boolean }>({ compact: false });
const useDensity = () => useContext(TableDensityContext);

export const TableCard: React.FC<PropsWithChildren> = ({ className, children }) => (
  <div className={cx('bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground overflow-hidden', className)}>
    {children}
  </div>
);

export const TableContainer: React.FC<PropsWithChildren> = ({ className, children }) => (
  <div className={cx('overflow-x-auto', className)}>{children}</div>
);

export const Table: React.FC<PropsWithChildren<{ compact?: boolean }>> = ({ className, children, compact = false }) => (
  <TableDensityContext.Provider value={{ compact }}>
    <table className={cx('min-w-full divide-y divide-foreground dark:divide-dark-foreground', className)}>{children}</table>
  </TableDensityContext.Provider>
);

export const THead: React.FC<PropsWithChildren> = ({ className, children }) => (
  <thead className={cx('bg-background dark:bg-dark-background', className)}>{children}</thead>
);

export const TBody: React.FC<PropsWithChildren> = ({ className, children }) => (
  <tbody className={cx('divide-y divide-foreground dark:divide-dark-foreground', className)}>{children}</tbody>
);

export const TR: React.FC<PropsWithChildren<{ hover?: boolean }>> = ({ className, children, hover = false }) => (
  <tr className={cx(hover ? 'hover:bg-foreground dark:hover:bg-dark-foreground/50 transition-colors' : '', className)}>{children}</tr>
);

type SortDirection = 'asc' | 'desc' | null;

export const TH: React.FC<PropsWithChildren<{ sortable?: boolean; sortDirection?: SortDirection; onSort?: () => void }>> = ({ className, children, sortable = false, sortDirection = null, onSort }) => {
  const { compact } = useDensity();
  const pad = compact ? 'px-3 py-2' : 'px-6 py-3';
  if (!sortable) {
    return (
      <th className={cx(pad, 'text-right text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider', className)}>
        {children}
      </th>
    );
  }
  return (
    <th className={cx(pad, 'text-right text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider', className)}>
      <button type="button" onClick={onSort} className="inline-flex items-center gap-1 group">
        <span>{children}</span>
        <svg className={cx('w-3 h-3 text-text-secondary dark:text-dark-text-secondary transition-transform', sortDirection === 'desc' && 'rotate-180')} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.25 8.27a.75.75 0 01-.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>
    </th>
  );
};

export const TD: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ className, children, ...rest }) => {
  const { compact } = useDensity();
  const pad = compact ? 'px-3 py-2' : 'px-6 py-4';
  return <td {...rest} className={cx(pad, 'whitespace-nowrap text-sm text-text dark:text-dark-text', className)}>{children}</td>;
};

// Pagination controls
export const Pagination: React.FC<{
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  className?: string;
}> = ({ page, pageSize, total, onPageChange, onPageSizeChange, className }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const canPrev = page > 1;
  const canNext = page < totalPages;
  const go = (p: number) => onPageChange(Math.min(Math.max(1, p), totalPages));

  return (
    <div className={cx('flex items-center justify-between px-4 py-3 border-t border-foreground dark:border-dark-foreground', className)}>
      <div className="text-xs text-text-secondary dark:text-dark-text-secondary">
        عرض {Math.min((page - 1) * pageSize + 1, total)}–{Math.min(page * pageSize, total)} من {total}
      </div>
      <div className="flex items-center gap-2">
        {onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(parseInt(e.target.value))}
            className="border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text text-xs px-2 py-1"
          >
            {[10, 20, 50].map(s => <option key={s} value={s}>{s}/صفحة</option>)}
          </select>
        )}
        <button onClick={() => go(page - 1)} disabled={!canPrev} className={cx('px-2 py-1 text-sm rounded-md', canPrev ? 'hover:bg-foreground dark:hover:bg-dark-foreground' : 'opacity-50 cursor-not-allowed')}>السابق</button>
        <span className="text-xs text-text-secondary dark:text-dark-text-secondary">{page}/{totalPages}</span>
        <button onClick={() => go(page + 1)} disabled={!canNext} className={cx('px-2 py-1 text-sm rounded-md', canNext ? 'hover:bg-foreground dark:hover:bg-dark-foreground' : 'opacity-50 cursor-not-allowed')}>التالي</button>
      </div>
    </div>
  );
};

// Empty state
export const EmptyState: React.FC<{ title: string; subtitle?: string; actionLabel?: string; onAction?: () => void; className?: string }> = ({ title, subtitle, actionLabel, onAction, className }) => (
  <div className={cx('text-center px-6 py-12', className)}>
    <div className="text-sm font-medium text-text dark:text-dark-text mb-1">{title}</div>
    {subtitle && <div className="text-xs text-text-secondary dark:text-dark-text-secondary mb-3">{subtitle}</div>}
    {actionLabel && (
      <button onClick={onAction} className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-medium text-white bg-primary hover:bg-primary/90">
        {actionLabel}
      </button>
    )}
  </div>
);
