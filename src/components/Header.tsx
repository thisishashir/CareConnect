import { Link, useNavigate } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  transparent?: boolean;
}

export function Header({ transparent = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className={`sticky top-0 z-50 ${transparent ? 'bg-white/95 backdrop-blur-sm' : 'bg-white'} shadow-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4A90E2] to-[#7ED8C9] flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <span className="text-xl font-semibold text-[#2D3748]">CareConnect</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/select-care" className="text-[#718096] hover:text-[#4A90E2] transition-colors">
              Find Care
            </Link>
            <Link to="/caregiver-onboarding" className="text-[#718096] hover:text-[#4A90E2] transition-colors">
              Become a Caregiver
            </Link>
            <a href="#how-it-works" className="text-[#718096] hover:text-[#4A90E2] transition-colors">
              How It Works
            </a>
            <a href="#contact" className="text-[#718096] hover:text-[#4A90E2] transition-colors">
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#E8F4FD] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#4A90E2]" />
            ) : (
              <Menu className="w-6 h-6 text-[#4A90E2]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#E2E8F0]">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/select-care"
                className="text-[#718096] hover:text-[#4A90E2] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Find Care
              </Link>
              <Link
                to="/caregiver-onboarding"
                className="text-[#718096] hover:text-[#4A90E2] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Become a Caregiver
              </Link>
              <a
                href="#how-it-works"
                className="text-[#718096] hover:text-[#4A90E2] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                How It Works
              </a>
              <a
                href="#contact"
                className="text-[#718096] hover:text-[#4A90E2] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
