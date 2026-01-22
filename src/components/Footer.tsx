import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E2E8F0] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4A90E2] to-[#7ED8C9] flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <span className="text-xl font-semibold text-[#2D3748]">CareConnect</span>
            </div>
            <p className="text-sm text-[#718096]">
              Connecting families with verified, trusted medical caregivers across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[#2D3748] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/select-care" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  Find a Caregiver
                </Link>
              </li>
              <li>
                <Link to="/caregiver-onboarding" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  Become a Caregiver
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-[#2D3748] mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#faq" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#safety" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a href="#privacy" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-sm text-[#718096] hover:text-[#4A90E2]">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h4 className="font-semibold text-[#2D3748] mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 text-[#4A90E2] mt-1 flex-shrink-0" />
                <span className="text-sm text-[#718096]">1800-123-4567</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-[#4A90E2] mt-1 flex-shrink-0" />
                <span className="text-sm text-[#718096]">support@careconnect.in</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#4A90E2] mt-1 flex-shrink-0" />
                <span className="text-sm text-[#718096]">Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] mt-8 pt-8 text-center">
          <p className="text-sm text-[#718096]">
            © 2026 CareConnect. All rights reserved. Made with care for Indian families.
          </p>
        </div>
      </div>
    </footer>
  );
}
