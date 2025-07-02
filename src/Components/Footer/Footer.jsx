// src/components/Footer.jsx
import React from 'react';
import { 
  FaFacebook, FaTwitter, FaLinkedin, FaInstagram, 
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaCreditCard 
} from 'react-icons/fa';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-purple-600 text-transparent bg-clip-text">
                TaskFlow Marketplace
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Connecting businesses with top freelance talent worldwide. 
              Our platform makes it simple to find, hire, and collaborate with 
              skilled professionals for any project.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-600 transition-colors">
                <FaFacebook className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-400 transition-colors">
                <FaTwitter className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-teal-700 transition-colors">
                <FaLinkedin className="text-lg" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <FaInstagram className="text-lg" />
              </a>
            </div>
          </div>

          {/* For Clients */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-teal-500">
              For Clients
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">How to Hire</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Find Freelancers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Post a Project</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Pricing Plans</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Success Stories</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Enterprise Solutions</a></li>
            </ul>
          </div>

          {/* For Freelancers */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-purple-500">
              For Freelancers
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">How to Find Work</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Create Profile</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Browse Projects</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Membership Plans</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Freelancer Resources</a></li>
              <li><a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">Community</a></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-green-500">
              Contact Us
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-teal-400 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-400">123 Business Avenue, Suite 100, San Francisco, CA 94107</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-teal-400 mr-3" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-teal-400 mr-3" />
                <span className="text-gray-400">support@taskflow.com</span>
              </li>
            </ul>
            
            <div className="mt-8">
              <h4 className="font-medium mb-3">Subscribe to Newsletter</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-500 w-full" 
                />
                <button className="bg-gradient-to-r from-teal-500 to-purple-600 px-4 py-2 rounded-r-lg font-medium hover:from-teal-600 hover:to-purple-700 transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods and Security */}
        <div className="border-t border-gray-800 pt-8 pb-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <span className="text-gray-500 mr-4">Secure Payments:</span>
            <div className="flex space-x-3">
              <FaCreditCard className="text-gray-400 text-xl" />
              <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
              <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
              <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
              <div className="w-8 h-5 bg-gray-200 rounded-sm"></div>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
            <Link to='/terms' className="text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</Link>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">Cookie Policy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">Sitemap</a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>© {new Date().getFullYear()} TaskFlow Marketplace. All rights reserved.</p>
          <p className="mt-2 text-sm">Designed and built with ❤️ for freelancers and businesses worldwide</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;