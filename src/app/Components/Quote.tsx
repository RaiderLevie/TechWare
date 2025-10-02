'use client';

import { useState } from 'react';

export default function Quote() {
  const [selectedPackage, setSelectedPackage] = useState<string>('');

  const packages = [
    {
      id: 'starter',
      name: 'Starter Package',
      price: '$2,500',
      description: 'Perfect for small businesses just getting started online',
      features: [
        'Responsive Website Design',
        'Up to 5 Pages',
        'Contact Form Integration',
        'Basic SEO Setup',
        'Mobile Optimization',
        '1 Month Free Support',
        'Google Analytics Setup',
        'Social Media Integration'
      ],
      timeline: '2-3 weeks',
      popular: false,
      color: 'gray'
    },
    {
      id: 'professional',
      name: 'Professional Package',
      price: '$5,500',
      description: 'Ideal for growing businesses that need more features and functionality',
      features: [
        'Everything in Starter',
        'Up to 10 Pages',
        'E-commerce Integration',
        'Advanced SEO Optimization',
        'Content Management System',
        '3 Months Free Support',
        'Email Marketing Setup',
        'Advanced Analytics',
        'Custom Functionality',
        'Performance Optimization',
        'Security Features',
        'Backup & Maintenance'
      ],
      timeline: '4-6 weeks',
      popular: true,
      color: 'red'
    },
    {
      id: 'enterprise',
      name: 'Enterprise Package',
      price: '$12,500',
      description: 'Complete digital solution for established businesses with complex needs',
      features: [
        'Everything in Professional',
        'Unlimited Pages',
        'Custom Web Application',
        'Mobile App Development',
        'Advanced E-commerce Features',
        '6 Months Free Support',
        'Digital Marketing Strategy',
        'Brand Identity Design',
        'Custom Integrations',
        'Advanced Security',
        'Scalable Infrastructure',
        'Priority Support',
        'Monthly Performance Reports',
        'Dedicated Project Manager'
      ],
      timeline: '8-12 weeks',
      popular: false,
      color: 'purple'
    }
  ];

  const handlePackageSelect = (packageId: string) => {
    setSelectedPackage(packageId);
  };

  const handleGetQuote = () => {
    if (selectedPackage) {
      // Redirect to contact form with pre-selected package
      window.location.href = `/contact?package=${selectedPackage}`;
    } else {
      alert('Please select a package first');
    }
  };

  return (
    <section id="quote" className="py-20 bg-gray-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Choose Your <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Package</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Select the perfect package for your business needs. All packages include our quality guarantee and ongoing support.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-700 mx-auto rounded-full"></div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative bg-gray-900/50 backdrop-blur-sm border-2 rounded-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer ${
                selectedPackage === pkg.id
                  ? 'border-red-500 shadow-2xl scale-105'
                  : pkg.popular
                  ? 'border-red-500/50 hover:border-red-500'
                  : 'border-gray-700/50 hover:border-gray-600'
              }`}
              onClick={() => handlePackageSelect(pkg.id)}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-red-600 to-red-800 text-white text-sm font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-red-500 mb-2">{pkg.price}</div>
                <p className="text-gray-300 text-sm mb-4">{pkg.description}</p>
                <div className="text-gray-400 text-sm">Timeline: {pkg.timeline}</div>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Selection Indicator */}
              {selectedPackage === pkg.id && (
                <div className="absolute top-4 right-4">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Package Comparison */}
        <div className="mb-12">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Package Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700/50">
                    <th className="text-left py-3 text-gray-300">Features</th>
                    <th className="text-center py-3 text-gray-300">Starter</th>
                    <th className="text-center py-3 text-gray-300">Professional</th>
                    <th className="text-center py-3 text-gray-300">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr className="border-b border-gray-700/30">
                    <td className="py-3">Website Pages</td>
                    <td className="text-center py-3">Up to 5</td>
                    <td className="text-center py-3">Up to 10</td>
                    <td className="text-center py-3">Unlimited</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-3">E-commerce</td>
                    <td className="text-center py-3">-</td>
                    <td className="text-center py-3">✓</td>
                    <td className="text-center py-3">✓ Advanced</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-3">Mobile App</td>
                    <td className="text-center py-3">-</td>
                    <td className="text-center py-3">-</td>
                    <td className="text-center py-3">✓</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-3">Support Duration</td>
                    <td className="text-center py-3">1 Month</td>
                    <td className="text-center py-3">3 Months</td>
                    <td className="text-center py-3">6 Months</td>
                  </tr>
                  <tr className="border-b border-gray-700/30">
                    <td className="py-3">Project Manager</td>
                    <td className="text-center py-3">-</td>
                    <td className="text-center py-3">-</td>
                    <td className="text-center py-3">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center">
          <div className="mb-8">
            <button
              onClick={handleGetQuote}
              className="bg-gradient-to-r from-red-600 to-red-800 text-white px-12 py-4 rounded-full text-lg font-medium hover:from-red-700 hover:to-red-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get Quote for Selected Package
            </button>
          </div>
          
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-300 mb-6">
              Don't see exactly what you need? We offer custom packages tailored to your specific requirements. 
              Contact us to discuss your project and get a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-full font-medium hover:border-red-500 hover:text-red-400 transition-all duration-200 text-center"
              >
                Contact Us for Custom Quote
              </a>
              <a
                href="#portfolio"
                className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-full font-medium hover:border-red-500 hover:text-red-400 transition-all duration-200 text-center"
              >
                View Our Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
