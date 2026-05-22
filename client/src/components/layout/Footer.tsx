import { Link } from 'react-router-dom';
import { UtensilsCrossed, Github, Heart } from 'lucide-react';

export const Footer = () => (
  <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg gradient-saffron flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold font-display gradient-text">MessMate</span>
          </Link>
          <p className="text-sm text-[var(--color-text-secondary)] max-w-xs">
            Your campus food companion. Rate meals, track hygiene, and make your voice heard.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-[var(--color-text-muted)]">Quick Links</h4>
          <div className="space-y-2">
            {['Reviews', 'Complaints', 'Menu', 'Hygiene'].map((link) => (
              <Link key={link} to={`/${link.toLowerCase()}`} className="block text-sm text-[var(--color-text-secondary)] hover:text-saffron-500 transition-colors">
                {link}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-[var(--color-text-muted)]">Connect</h4>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:text-saffron-500 transition-colors">
            <Github className="w-4 h-4" /> GitHub
          </a>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-[var(--color-text-muted)]">
        <p>© {new Date().getFullYear()} MessMate. All rights reserved.</p>
        <p className="flex items-center gap-1">Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for hostelers</p>
      </div>
    </div>
  </footer>
);
