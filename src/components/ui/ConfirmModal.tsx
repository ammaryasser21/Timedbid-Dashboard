import React from 'react';

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  message?: string | React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title = 'تأكيد العملية',
  message = 'هل أنت متأكد من المتابعة؟',
  confirmText = 'تأكيد',
  cancelText = 'إلغاء',
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onCancel} />
      <div className="relative z-10 w-full max-w-md mx-4 rounded-lg border border-foreground dark:border-dark-foreground bg-real-background dark:bg-dark-real-background shadow-overlay">
        <div className="p-5 border-b border-foreground dark:border-dark-foreground">
          <h3 className="text-lg font-semibold text-text dark:text-dark-text">{title}</h3>
        </div>
        <div className="p-5">
          <div className="text-sm text-text-secondary dark:text-dark-text-secondary">
            {message}
          </div>
        </div>
        <div className="p-4 flex items-center justify-end gap-3 border-t border-foreground dark:border-dark-foreground">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium rounded-md text-text-secondary dark:text-dark-text-secondary hover:text-text dark:hover:text-dark-text hover:bg-foreground/60 dark:hover:bg-dark-foreground/60"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
