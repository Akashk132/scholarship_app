import React from 'react';
import { FaGraduationCap, FaSearch, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaGraduationCap className="text-3xl" />
              <h3 className="text-2xl font-bold">Scholars</h3>
            </div>
            <p className="text-purple-200">Your pathway to educational excellence</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-purple-200">
              <li><a href="#" className="hover:text-white transition">Browse Scholarships</a></li>
              <li><a href="#" className="hover:text-white transition">My Applications</a></li>
              <li><a href="#" className="hover:text-white transition">Resources</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-lg font-bold mb-4">Information</h4>
            <ul className="space-y-2 text-purple-200">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-purple-200">
              <p className="flex items-center gap-2">
                <FaPhone /> +1 (555) 123-4567
              </p>
              <p className="flex items-center gap-2">
                <FaEnvelope /> info@scholars.edu
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-700 pt-8">
          <p className="text-center text-purple-300">
            &copy; 2024 Scholars Management. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
