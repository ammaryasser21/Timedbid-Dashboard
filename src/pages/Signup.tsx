import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      return;
    }
    setIsSubmitting(true);
    try {
      // Fake async signup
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-text dark:text-dark-text">الاسم الكامل</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-foreground dark:border-dark-foreground bg-background dark:bg-dark-background px-3 py-2 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="أدخل اسمك"
              autoComplete="name"
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-text dark:text-dark-text">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-foreground dark:border-dark-foreground bg-background dark:bg-dark-background px-3 py-2 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="name@example.com"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-text dark:text-dark-text">كلمة المرور</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-foreground dark:border-dark-foreground bg-background dark:bg-dark-background px-3 py-2 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
              autoComplete="new-password"
              minLength={6}
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-text dark:text-dark-text">تأكيد كلمة المرور</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-md border border-foreground dark:border-dark-foreground bg-background dark:bg-dark-background px-3 py-2 text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
              autoComplete="new-password"
              minLength={6}
            />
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


