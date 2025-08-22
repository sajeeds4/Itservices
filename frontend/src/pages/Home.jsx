import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';
import GlassCard from '../components/GlassCard';

const Home = () => {
  const [services, setServices] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesData, industriesData] = await Promise.all([
          apiService.getServices(),
          apiService.getIndustries(),
        ]);
        
        setServices(servicesData?.slice(0, 8) || []);
        setIndustries(industriesData?.slice(0, 6) || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Set dummy data if API fails
        setServices([
          { id: 1, title: 'Web Development', slug: 'web-development', description: 'Custom web applications built with cutting-edge technologies for optimal performance and user experience.' },
          { id: 2, title: 'ERP Solutions', slug: 'erp', description: 'Streamline your business processes with Odoo and NextERP implementations.' },
          { id: 3, title: 'Digital Marketing', slug: 'digital-marketing', description: 'SEO, SEM, and lead generation strategies that drive measurable business growth.' },
          { id: 4, title: 'Product Engineering', slug: 'product-engineering', description: 'End-to-end product development from concept to deployment.' },
          { id: 5, title: 'Cloud Services', slug: 'cloud', description: 'AWS, Azure, and GCP solutions for scalable, secure, and cost-effective infrastructure.' },
          { id: 6, title: 'AI Solutions', slug: 'ai', description: 'Intelligent automation and machine learning solutions for competitive advantage.' },
          { id: 7, title: 'Cybersecurity', slug: 'cybersecurity', description: 'Comprehensive security solutions to protect your digital assets and data.' },
        ]);
        
        setIndustries([
          { id: 1, title: 'Healthcare', slug: 'healthcare', description: 'Healthcare technology solutions' },
          { id: 2, title: 'Finance', slug: 'finance', description: 'Financial services technology' },
          { id: 3, title: 'Retail', slug: 'retail', description: 'Retail and e-commerce solutions' },
          { id: 4, title: 'Manufacturing', slug: 'manufacturing', description: 'Manufacturing process optimization' },
          { id: 5, title: 'Education', slug: 'education', description: 'Educational technology solutions' },
          { id: 6, title: 'Real Estate', slug: 'real-estate', description: 'Real estate technology solutions' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const serviceIcons = {
    'web-development': { icon: '🌐', gradient: 'from-blue-500 to-cyan-500' },
    'erp': { icon: '⚙️', gradient: 'from-purple-500 to-pink-500' },
    'digital-marketing': { icon: '📈', gradient: 'from-green-500 to-teal-500' },
    'product-engineering': { icon: '🔧', gradient: 'from-orange-500 to-red-500' },
    'cloud': { icon: '☁️', gradient: 'from-blue-400 to-indigo-500' },
    'ai': { icon: '🤖', gradient: 'from-indigo-500 to-purple-500' },
    'cybersecurity': { icon: '🔒', gradient: 'from-red-500 to-pink-500' },
  };

  const industryIcons = {
    'healthcare': { icon: '🏥', gradient: 'from-green-400 to-blue-500' },
    'finance': { icon: '💰', gradient: 'from-yellow-400 to-orange-500' },
    'retail': { icon: '🛍️', gradient: 'from-pink-400 to-red-500' },
    'manufacturing': { icon: '🏭', gradient: 'from-blue-400 to-purple-500' },
    'education': { icon: '🎓', gradient: 'from-indigo-400 to-cyan-500' },
    'real-estate': { icon: '🏢', gradient: 'from-gray-400 to-gray-600' },
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-gradient-to-r from-yellow-400 to-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-gradient-to-r from-green-400 to-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-8">
            {/* Hero Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold">
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent animate-gradient-x">
                  Transform Your Business
                </span>
                <span className="block text-gray-800 mt-4">
                  with Cutting-Edge IT Solutions
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                GMS IT Services & Consultancy delivers innovative technology solutions 
                that drive growth, efficiency, and competitive advantage for your business.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <GlassCard variant="primary" className="rounded-2xl overflow-hidden group" hover={true} glow={true}>
                <Link
                  to="/services"
                  className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 group-hover:scale-105"
                >
                  Explore Our Services
                  <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </GlassCard>
              
              <GlassCard variant="gradient" className="rounded-2xl p-1 group" hover={true}>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 text-lg font-semibold text-gray-700 hover:text-blue-600 transition-all duration-300 group-hover:scale-105"
                >
                  Get Free Consultation
                  <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.418 8-9 8a9.013 9.013 0 01-5.314-1.686l-3-1.5-1.5-3A9.013 9.013 0 010 12c0-4.418 4.418-8 9-8s9 3.582 9 8z" />
                  </svg>
                </Link>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT solutions designed to accelerate your digital transformation journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const iconData = serviceIcons[service.slug] || { icon: '🔧', gradient: 'from-gray-400 to-gray-600' };
              return (
                <GlassCard 
                  key={service.id}
                  variant="gradient"
                  className="rounded-3xl p-8 group cursor-pointer"
                  hover={true}
                  tilt={true}
                >
                  <div className="space-y-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${iconData.gradient} flex items-center justify-center text-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      {iconData.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          <div className="text-center mt-16">
            <GlassCard variant="primary" className="inline-block rounded-2xl overflow-hidden group" hover={true}>
              <Link
                to="/services"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
              >
                View All Services
                <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored solutions across diverse industries with deep domain expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => {
              const iconData = industryIcons[industry.slug] || { icon: '🏢', gradient: 'from-gray-400 to-gray-600' };
              return (
                <GlassCard 
                  key={industry.id}
                  variant="light"
                  className="rounded-2xl p-6 text-center group cursor-pointer"
                  hover={true}
                >
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${iconData.gradient} flex items-center justify-center text-2xl mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    {iconData.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    {industry.title}
                  </h3>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <GlassCard variant="primary" className="rounded-3xl p-12" hover={false} glow={true}>
            <div className="space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-blue-100 leading-relaxed">
                Let's discuss how our innovative IT solutions can drive your business forward. 
                Get started with a free consultation today.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <GlassCard variant="light" className="inline-block rounded-2xl overflow-hidden group" hover={true}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center px-8 py-4 text-lg font-semibold text-gray-800 hover:text-blue-600 transition-all duration-300"
                  >
                    Start Your Project
                    <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </GlassCard>
                
                <GlassCard variant="gradient" className="inline-block rounded-2xl overflow-hidden group" hover={true}>
                  <Link
                    to="/case-studies"
                    className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300"
                  >
                    View Case Studies
                    <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </Link>
                </GlassCard>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default Home;
