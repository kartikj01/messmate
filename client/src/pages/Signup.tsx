import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Mail, Lock, User, Hash, Building } from 'lucide-react';
import { HOSTEL_BLOCKS } from '@/constants';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(2, 'Min 2 characters').max(50),
  email: z.string().email('Valid email required'),
  password: z.string().min(6, 'Min 6 characters'),
  rollNumber: z.string().optional(),
  hostelBlock: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const Signup = () => {
  const { signup } = useAuth();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await signup(data);
    } catch (error: any) {
      toast.error(error.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold font-display mb-2">Create account</h1>
      <p className="text-[var(--color-text-secondary)] mb-8">Join MessMate and share your feedback</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Full Name" placeholder="John Doe" icon={<User className="w-4 h-4" />} {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail className="w-4 h-4" />} {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} {...register('password')} error={errors.password?.message} />
        <Input label="Roll Number (optional)" placeholder="CS2024001" icon={<Hash className="w-4 h-4" />} {...register('rollNumber')} />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-text-secondary)]">Hostel Block (optional)</label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
            <select {...register('hostelBlock')} className="input-field pl-10 appearance-none">
              <option value="">Select block</option>
              {HOSTEL_BLOCKS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>

        <Button type="submit" loading={loading} className="w-full">Create Account</Button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-saffron-500 hover:text-saffron-600">Sign In</Link>
      </p>
    </div>
  );
};

export default Signup;
