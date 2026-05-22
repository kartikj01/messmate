import { Link } from 'react-router-dom';
import { Home, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

const NotFound = () => (
  <div className="min-h-[70vh] flex items-center justify-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center px-4"
    >
      <div className="w-20 h-20 rounded-2xl gradient-saffron flex items-center justify-center mx-auto mb-6 shadow-glow-saffron">
        <UtensilsCrossed className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-6xl font-bold font-display gradient-text mb-3">404</h1>
      <p className="text-xl font-semibold mb-2">Page not found</p>
      <p className="text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
        Looks like this dish isn't on the menu. Let's get you back to the kitchen!
      </p>
      <Link to="/">
        <Button>
          <Home className="w-4 h-4" /> Back to Home
        </Button>
      </Link>
    </motion.div>
  </div>
);

export default NotFound;
