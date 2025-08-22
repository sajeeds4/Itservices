import React from 'react';
import { Link } from 'react-router-dom';
import { useGlobalSettings } from '../contexts/GlobalSettingsContext';

const Footer = () => {
  const { settings } = useGlobalSettings();

  const navigation = {
    services: [
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'ERP Solutions', href: '/services/erp' },
      { name: 'Digital Marketing', href: '/services/digital-marketing' },
      { name: 'Cloud Services', href: '/services/cloud' },
    ],
    company: [
      { name: 'About Us', href: '/about-us' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact', href: '/contact' },
    ],
    industries: [
      { name: 'Retail', href: '/industries/retail' },
      { name: 'Healthcare', href: '/industries/healthcare' },
      { name: 'Manufacturing', href: '/industries/manufacturing' },
      { name: 'Education', href: '/industries/education' },
    ],
  };

  const socialLinks = settings.socialLinks || [];

  return (
    import React from 'react';
import { Link } from 'react-router-dom';
import { useGlobalSettings } from '../contexts/GlobalSettingsContext';
import Logo from './Logo';
import GlassCard from './GlassCard';

const Footer = () => {
  const { settings } = useGlobalSettings();

  const navigation = {
    services: [
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'ERP Solutions', href: '/services/erp' },
      { name: 'Digital Marketing', href: '/services/digital-marketing' },
      { name: 'Cloud Services', href: '/services/cloud' },
    ],
    company: [
      { name: 'About Us', href: '/about-us' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact', href: '/contact' },
    ],
    industries: [
      { name: 'Retail', href: '/industries/retail' },
      { name: 'Healthcare', href: '/industries/healthcare' },
      { name: 'Manufacturing', href: '/industries/manufacturing' },
      { name: 'Education', href: '/industries/education' },
    ],
  };

  const socialLinks = settings.socialLinks || [];

  return (
    <footer className="relative mt-24">
      {/* Background with glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-800/80 to-transparent backdrop-blur-xl"></div>
      
      <div className="relative z-10">
        <GlassCard 
          variant="dark" 
          className="rounded-t-3xl border-t border-white/10 border-x-0 border-b-0"
          hover={false}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
              {/* Company Info */}
              <div className="lg:col-span-2 space-y-6">
                <Logo className="h-12" />
                <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                  Transforming businesses through innovative technology solutions. 
                  Your trusted partner for digital excellence and growth.
                </p>
                
                {/* Social Links */}
                <div className="flex space-x-4">
                  {socialLinks.length > 0 ? (
                    socialLinks.map((link, index) => (
                      <GlassCard 
                        key={index}
                        variant="light"
                        className="rounded-xl p-3 group"
                        hover={true}
                      >
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                          <span className="sr-only">{link.platform}</span>
                          <div className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-300">
                            {/* Social icon placeholder */}
                            🔗
                          </div>
                        </a>
                      </GlassCard>
                    ))
                  ) : (
                    // Default social links
                    ['LinkedIn', 'Twitter', 'Facebook', 'Instagram'].map((platform, index) => (
                      <GlassCard 
                        key={index}
                        variant="light"
                        className="rounded-xl p-3 group"
                        hover={true}
                      >
                        <a
                          href="#"
                          className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                          <span className="sr-only">{platform}</span>
                          <div className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-300">
                            {platform === 'LinkedIn' && '💼'}
                            {platform === 'Twitter' && '🐦'}
                            {platform === 'Facebook' && '📘'}
                            {platform === 'Instagram' && '📷'}
                          </div>
                        </a>
                      </GlassCard>
                    ))
                  )}
                </div>
              </div>

              {/* Services */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white">Services</h3>
                <ul className="space-y-3">
                  {navigation.services.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-base group flex items-center"
                      >
                        <span className="w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-3"></span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white">Company</h3>
                <ul className="space-y-3">
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-base group flex items-center"
                      >
                        <span className="w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-3"></span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Industries */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white">Industries</h3>
                <ul className="space-y-3">
                  {navigation.industries.map((item) => (
                    <li key={item.name}>
                      <Link
                        to={item.href}
                        className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-base group flex items-center"
                      >
                        <span className="w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-3"></span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="mt-16 pt-8 border-t border-white/10">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="text-gray-400 text-base">
                  © {new Date().getFullYear()} GMS IT Services & Consultancy. All rights reserved.
                </div>
                <div className="flex space-x-8 text-sm">
                  <Link 
                    to="/privacy" 
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    Privacy Policy
                  </Link>
                  <Link 
                    to="/terms" 
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    Terms of Service
                  </Link>
                  <Link 
                    to="/cookies" 
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    Cookie Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </footer>
  );
};

export default Footer;
