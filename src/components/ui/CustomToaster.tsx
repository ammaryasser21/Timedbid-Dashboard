import React from 'react';
import { Toaster, ToastOptions } from 'react-hot-toast';

const CustomToaster: React.FC = () => {
  const toastOptions: ToastOptions = {
    duration: 2000,
    style: {
      background: 'var(--real-background-color)',
      color: 'var(--text-color)',
      border: '1px solid var(--foreground)',
      borderRadius: '8px',
      boxShadow: '0px 4px 8px -2px rgba(0, 0, 0, 0.04), 0px 2px 4px -2px rgba(0, 0, 0, 0.08)',
      fontFamily: 'Cairo, sans-serif',
      fontSize: '14px',
      fontWeight: '400',
      padding: '12px 16px',
      direction: 'rtl',
      minWidth: '300px',
      maxWidth: '400px',
    },
    success: {
      iconTheme: {
        primary: '#d99e4c',
        secondary: 'var(--real-background-color)',
      },
      style: {
        background: 'var(--real-background-color)',
        color: 'var(--text-color)',
        border: '1px solid var(--foreground)',
        borderLeft: '4px solid #d99e4c',
        borderRadius: '8px',
        boxShadow: '0px 4px 8px -2px rgba(0, 0, 0, 0.04), 0px 2px 4px -2px rgba(0, 0, 0, 0.08)',
        fontFamily: 'Cairo, sans-serif',
        fontSize: '14px',
        fontWeight: '400',
        padding: '12px 16px',
        direction: 'rtl',
        minWidth: '300px',
        maxWidth: '400px',
      },
    },
    error: {
      iconTheme: {
        primary: '#ef4444',
        secondary: 'var(--real-background-color)',
      },
      style: {
        background: 'var(--real-background-color)',
        color: 'var(--text-color)',
        border: '1px solid var(--foreground)',
        borderLeft: '4px solid #ef4444',
        borderRadius: '8px',
        boxShadow: '0px 4px 8px -2px rgba(0, 0, 0, 0.04), 0px 2px 4px -2px rgba(0, 0, 0, 0.08)',
        fontFamily: 'Cairo, sans-serif',
        fontSize: '14px',
        fontWeight: '400',
        padding: '12px 16px',
        direction: 'rtl',
        minWidth: '300px',
        maxWidth: '400px',
      },
    },
    loading: {
      iconTheme: {
        primary: '#d99e4c',
        secondary: 'var(--real-background-color)',
      },
      style: {
        background: 'var(--real-background-color)',
        color: 'var(--text-color)',
        border: '1px solid var(--foreground)',
        borderLeft: '4px solid #d99e4c',
        borderRadius: '8px',
        boxShadow: '0px 4px 8px -2px rgba(0, 0, 0, 0.04), 0px 2px 4px -2px rgba(0, 0, 0, 0.08)',
        fontFamily: 'Cairo, sans-serif',
        fontSize: '14px',
        fontWeight: '400',
        padding: '12px 16px',
        direction: 'rtl',
        minWidth: '300px',
        maxWidth: '400px',
      },
    },
  };

  return (
    <Toaster 
      position="top-left" 
      toastOptions={toastOptions}
      containerStyle={{
        top: 20,
        left: 20,
      }}
    />
  );
};

export default CustomToaster;
