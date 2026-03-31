import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FieldError from '../components/ui/FieldError';
import { inputErrorClass, isValidEmail } from '../lib/validation';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const baseInput =
    'w-full rounded-md border bg-background dark:bg-dark-background px-3 py-2 text-text dark:text-dark-text focus:outline-none focus:ring-2';

  const validateFields = () => {
    const next: typeof fieldErrors = {};
    if (!name.trim()) next.name = 'يرجى إدخال الاسم الكامل';
    if (!email.trim()) next.email = 'يرجى إدخال البريد الإلكتروني';
    else if (!isValidEmail(email)) next.email = 'صيغة البريد الإلكتروني غير صحيحة';
    if (!password) next.password = 'يرجى إدخال كلمة المرور';
    else if (password.length < 6) next.password = 'كلمة المرور يجب ألا تقل عن 6 أحرف';
    if (!confirmPassword) next.confirmPassword = 'يرجى تأكيد كلمة المرور';
    else if (password !== confirmPassword) next.confirmPassword = 'كلمتا المرور غير متطابقتين';
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateFields()) return;
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 700));
      navigate('/dashboard');
    } catch (err) {
      setError('حدث خطأ. حاول مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background dark:bg-dark-background px-4">
      <div className="w-full max-w-md bg-real-background dark:bg-dark-real-background shadow rounded-xl p-6 sm:p-8 border border-foreground dark:border-dark-foreground">
        <h1 className="text-2xl font-semibold text-center mb-1 text-text dark:text-dark-text">إنشاء حساب</h1>
        <p className="text-center text-text-secondary dark:text-dark-text-secondary mb-6">سجّل بياناتك للبدء في الاستخدام</p>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-100 dark:bg-red-950/40 dark:text-red-400 p-3 rounded">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="signup-name" className="block text-sm mb-1 text-text dark:text-dark-text">الاسم الكامل</label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setFieldErrors((p) => ({ ...p, name: undefined }));
              }}
              className={`${baseInput} border-foreground dark:border-dark-foreground focus:ring-primary ${inputErrorClass(!!fieldErrors.name)}`}
              placeholder="أدخل اسمك"
              autoComplete="name"
              aria-invalid={!!fieldErrors.name}
              aria-describedby={fieldErrors.name ? 'signup-name-error' : undefined}
            />
            <FieldError id="signup-name-error" message={fieldErrors.name} />
          </div>
          <div>
            <label htmlFor="signup-email" className="block text-sm mb-1 text-text dark:text-dark-text">البريد الإلكتروني</label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setFieldErrors((p) => ({ ...p, email: undefined }));
              }}
              className={`${baseInput} border-foreground dark:border-dark-foreground focus:ring-primary ${inputErrorClass(!!fieldErrors.email)}`}
              placeholder="name@example.com"
              autoComplete="email"
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? 'signup-email-error' : undefined}
            />
            <FieldError id="signup-email-error" message={fieldErrors.email} />
          </div>
          <div>
            <label htmlFor="signup-password" className="block text-sm mb-1 text-text dark:text-dark-text">كلمة المرور</label>
            <input
              id="signup-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setFieldErrors((p) => ({ ...p, password: undefined }));
              }}
              className={`${baseInput} border-foreground dark:border-dark-foreground focus:ring-primary ${inputErrorClass(!!fieldErrors.password)}`}
              placeholder="••••••••"
              autoComplete="new-password"
              aria-invalid={!!fieldErrors.password}
              aria-describedby={fieldErrors.password ? 'signup-password-error' : undefined}
            />
            <FieldError id="signup-password-error" message={fieldErrors.password} />
          </div>
          <div>
            <label htmlFor="signup-confirm" className="block text-sm mb-1 text-text dark:text-dark-text">تأكيد كلمة المرور</label>
            <input
              id="signup-confirm"
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setFieldErrors((p) => ({ ...p, confirmPassword: undefined }));
              }}
              className={`${baseInput} border-foreground dark:border-dark-foreground focus:ring-primary ${inputErrorClass(!!fieldErrors.confirmPassword)}`}
              placeholder="••••••••"
              autoComplete="new-password"
              aria-invalid={!!fieldErrors.confirmPassword}
              aria-describedby={fieldErrors.confirmPassword ? 'signup-confirm-error' : undefined}
            />
            <FieldError id="signup-confirm-error" message={fieldErrors.confirmPassword} />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-primary text-white py-2.5 font-medium hover:bg-primary/90 disabled:opacity-60"
          >
            {isSubmitting ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-text-secondary dark:text-dark-text-secondary">
          لديك حساب بالفعل؟
          {' '}
          <Link to="/login" className="text-primary hover:underline">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
