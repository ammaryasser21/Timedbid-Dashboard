import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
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
        <h1 className="text-2xl font-semibold text-center mb-1 text-text dark:text-dark-text">تسجيل الدخول</h1>
        <p className="text-center text-text-secondary dark:text-dark-text-secondary mb-6">أدخل بيانات حسابك للوصول للوحة التحكم</p>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-100 dark:bg-red-950/40 dark:text-red-400 p-3 rounded">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-primary text-white py-2.5 font-medium hover:bg-primary/90 disabled:opacity-60"
          >
            {isSubmitting ? 'جاري تسجيل الدخول...' : 'دخول'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-text-secondary dark:text-dark-text-secondary">
          ليس لديك حساب؟
          {' '}
          <Link to="/signup" className="text-primary hover:underline">إنشاء حساب</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;


