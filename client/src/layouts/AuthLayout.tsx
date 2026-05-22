import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { UtensilsCrossed } from 'lucide-react';

export const AuthLayout = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen flex">
      {/* Left - Branding */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12">
        <div className="text-white text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center mx-auto mb-8">
            <UtensilsCrossed className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-bold font-display mb-4">MessMate</h1>
          <p className="text-lg text-white/80 leading-relaxed">
            Your campus food companion. Rate meals, track hygiene, and make your hostel dining experience better.
          </p>
          <div className="mt-8 flex items-center justify-center gap-8 text-sm text-white/60">
            <div><span className="block text-2xl font-bold text-white">500+</span>Reviews</div>
            <div><span className="block text-2xl font-bold text-white">50+</span>Students</div>
            <div><span className="block text-2xl font-bold text-white">4.2</span>Avg Rating</div>
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl gradient-saffron flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-display gradient-text">MessMate</span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};
