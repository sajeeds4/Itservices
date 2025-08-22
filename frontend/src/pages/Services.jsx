import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../services/api';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await apiService.getServices();
        setServices(data || []);
      } catch (error) {
        console.error('Error fetching services:', error);
        // Dummy data fallback
        setServices([
          {
            id: 1,
            title: 'Web Development',
            slug: 'web-development',
            description: 'Custom web applications using modern technologies like React, Node.js, and cloud platforms.',
            category: 'web-development',
          },
          {
            id: 2,
            title: 'ERP Solutions',
            slug: 'erp',
            description: 'Comprehensive ERP implementations with Odoo and NextERP for streamlined business operations.',
            category: 'erp',
          },
          {
            id: 3,
            title: 'Digital Marketing',
            slug: 'digital-marketing',
            description: 'Lead generation, SEO/SEM, and digital marketing strategies to grow your online presence.',
            category: 'digital-marketing',
          },
          {
            id: 4,
            title: 'Product Engineering',
            slug: 'product-engineering',
            description: 'End-to-end product development from concept to deployment with agile methodologies.',
            category: 'product-engineering',
          },
          {
            id: 5,
            title: 'Cloud Services',
            slug: 'cloud',
            description: 'Cloud consulting, migration, and management services for AWS, Azure, and Google Cloud.',
            category: 'cloud',
          },
          {
            id: 6,
            title: 'Networking Solutions',
            slug: 'networking',
            description: 'Network infrastructure setup, security implementation, and ongoing maintenance.',
            category: 'networking',
          },
          {
            id: 7,
            title: 'AI Solutions',
            slug: 'ai',
            description: 'AI-powered business solutions, machine learning models, and intelligent chatbots.',
            category: 'ai',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-primary-700 py-24 px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Our Services
          </h1>
          <p className="mt-6 text-lg leading-8 text-primary-200">
            Comprehensive IT solutions designed to accelerate your business growth and digital transformation.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary-600">Complete Solutions</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to succeed digitally
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              From web development to AI implementation, we provide end-to-end technology services 
              that drive innovation and business growth.
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {services.map((service) => (
                <div key={service.id} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary-600">
                      <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495" />
                      </svg>
                    </div>
                    {service.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{service.description}</p>
                    <p className="mt-6">
                      <Link
                        to={`/services/${service.slug}`}
                        className="text-sm font-semibold leading-6 text-primary-600 hover:text-primary-500"
                      >
                        Learn more <span aria-hidden="true">→</span>
                      </Link>
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Let's discuss how our services can help transform your business and achieve your goals.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/contact"
                className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                Contact us
              </Link>
              <Link to="/case-studies" className="text-sm font-semibold leading-6 text-gray-900">
                View case studies <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
