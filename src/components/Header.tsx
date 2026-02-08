'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'nav_home', label: 'Home', href: '/homepage' },
    { id: 'nav_memories', label: 'Our Memories', href: '/memories' },
    { id: 'nav_proposal', label: 'Special Message', href: '/proposal' },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm border-b border-rose-200 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/homepage"
          className="flex items-center gap-2 group"
        >
          <Icon
            name="HeartIcon"
            variant="solid"
            size={28}
            className="text-primary group-hover:scale-110 transition-transform duration-300"
          />
          <span className="text-xl font-semibold tracking-tight text-foreground">
            Our Love Story
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {navLinks?.map((link) => (
            <Link
              key={link?.id}
              href={link?.href}
              className={`hover:text-primary transition-colors duration-300 relative ${
                pathname === link?.href ? 'text-primary' : ''
              }`}
            >
              {link?.label}
              {pathname === link?.href && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="/proposal"
          className="hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
        >
          See the Surprise
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          <Icon
            name={isMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
            size={24}
          />
        </button>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-rose-200 shadow-lg">
          <div className="px-6 py-4 space-y-4">
            {navLinks?.map((link) => (
              <Link
                key={link?.id}
                href={link?.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-base font-medium transition-colors ${
                  pathname === link?.href
                    ? 'text-primary' :'text-muted-foreground hover:text-primary'
                }`}
              >
                {link?.label}
              </Link>
            ))}
            <Link
              href="/proposal"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center px-6 py-3 text-sm font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all"
            >
              See the Surprise
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}