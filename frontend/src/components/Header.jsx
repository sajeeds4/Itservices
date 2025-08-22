import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGlobalSettings } from '../contexts/GlobalSettingsContext';
import Logo from './Logo';
// import { mediaUrl } from '../services/media';
import GlassCard from './GlassCard';

const Header = () => {
  const { settings } = useGlobalSettings();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Industries', href: '/industries' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* Background blur overlay */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-cyan-50/50 pointer-events-none z-0"></div>
      
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex justify-start lg:w-0 lg:flex-1">
              <Link to="/" className="flex items-center group">
                <Logo className="h-12" />
              </Link>
            </div>
            
            <div className="-mr-2 -my-2 md:hidden">
              <GlassCard 
                variant="primary" 
                className="rounded-xl p-2"
                hover={true}
              >
                <button
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none transition-colors duration-200"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <span className="sr-only">Open menu</span>
                  <svg
                    className={`h-6 w-6 transform transition-transform duration-300 ${isMenuOpen ? 'rotate-45' : ''}`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {isMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </GlassCard>
            </div>

            <nav className="hidden md:block">
              <GlassCard 
                variant="gradient" 
                className="rounded-full px-6 py-3 hover:scale-105"
                hover={true}
              >
                <div className="flex items-center space-x-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 group ${
                        isActive(item.href)
                          ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg'
                          : 'text-gray-700 hover:text-blue-600 hover:bg-white/20'
                      }`}
                    >
                      {item.name}
                      {/* Active indicator glow */}
                      {isActive(item.href) && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 blur-sm animate-pulse"></div>
                      )}
                      {/* Hover shimmer */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
                    </Link>
                  ))}
                </div>
              </GlassCard>
            </nav>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 p-4 transition transform origin-top md:hidden z-50">
            <GlassCard 
              variant="primary" 
              className="rounded-2xl p-6"
              hover={false}
            >
              <div className="flex items-center justify-between mb-6">
                <Logo variant="icon" className="h-8" />
                <button
                  type="button"
                  className="p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <nav className="space-y-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                      isActive(item.href)
                        ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg transform scale-105'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-white/20 hover:transform hover:scale-105'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </GlassCard>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
