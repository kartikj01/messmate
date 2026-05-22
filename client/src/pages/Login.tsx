import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Mail, Lock, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(1, 'Password is required'),
});

type FormData = z.infer<typeof schema>;

const Login = () => {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
    } catch (error: any) {
      toast.error(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold font-display mb-2">Welcome back</h1>
      <p className="text-[var(--color-text-secondary)] mb-8">Sign in to your MessMate account</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<Mail className="w-4 h-4" />}
          {...register('email')}
          error={errors.email?.message}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          icon={<Lock className="w-4 h-4" />}
          {...register('password')}
          error={errors.password?.message}
        />

        <Button type="submit" loading={loading} className="w-full">
          <LogIn className="w-4 h-4" /> Sign In
        </Button>
      </form>

      <div className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
        Don't have an account?{' '}
        <Link to="/signup" className="font-semibold text-saffron-500 hover:text-saffron-600 transition-colors">
          Sign Up
        </Link>
      </div>

      <div className="mt-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[var(--color-border)]" /></div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[var(--color-bg)] px-2 text-[var(--color-text-muted)]">Demo Credentials</span>
          </div>
        </div>
        <div className="mt-4 glass-card p-4 text-sm space-y-1">
          <p><span className="text-[var(--color-text-muted)]">Student:</span> student1@messmate.com / password123</p>
          <p><span className="text-[var(--color-text-muted)]">Admin:</span> admin@messmate.com / Admin@123456</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
