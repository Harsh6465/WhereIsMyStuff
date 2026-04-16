import { Link } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Browse Items', href: '/browse' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/40 backdrop-blur-lg border-b border-[#9d4edd]/20'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold bg-gradient-to-r from-[#9d4edd] via-[#f472b6] to-[#38bdf8] bg-clip-text text-transparent hover:opacity-80 transition-opacity"
        >
          ✨ WhereIsMyStuff
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-300 hover:text-[#e4c1f9] transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#9d4edd] to-[#f472b6] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/login"
            className="px-6 py-2 rounded-full border border-[#9d4edd] text-[#9d4edd] hover:bg-[#9d4edd]/10 hover:shadow-lg hover:shadow-[#9d4edd]/30 transition-all"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-[#9d4edd] to-[#f472b6] text-white hover:shadow-lg hover:shadow-[#9d4edd]/50 hover:scale-105 transition-all"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-[#e4c1f9] hover:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/80 backdrop-blur-md border-b border-[#9d4edd]/20 p-4">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-[#e4c1f9] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 pt-4">
              <Link
                to="/login"
                className="flex-1 px-4 py-2 rounded-full border border-[#9d4edd] text-[#9d4edd] text-center hover:bg-[#9d4edd]/10 transition-all"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="flex-1 px-4 py-2 rounded-full bg-gradient-to-r from-[#9d4edd] to-[#f472b6] text-white text-center hover:shadow-lg transition-all"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
