'use client';

import { useState } from 'react';

export default function Services() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      title: "Website Design & Development",
      description: "Custom, responsive websites that convert visitors into customers and drive business growth.",
      icon: "🎨",
      features: [
        "Responsive Design for All Devices",
        "SEO Optimization & Analytics",
        "Fast Loading & Performance",
        "Content Management System",
        "E-commerce Integration",
        "Mobile-First Approach"
      ],
      price: "Starting at $2,500",
      timeline: "2-4 weeks"
    },
    {
      title: "E-commerce Solutions",
      description: "Complete online stores with payment processing, inventory management, and customer analytics.",
      icon: "🛒",
      features: [
        "Payment Gateway Integration",
        "Inventory Management System",
        "Customer Account Management",
        "Order Tracking & Fulfillment",
        "Marketing Automation",
        "Analytics & Reporting"
      ],
      price: "Starting at $4,500",
      timeline: "4-6 weeks"
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android that engage your customers.",
      icon: "📱",
      features: [
        "Cross-Platform Development",
        "App Store Optimization",
        "Push Notifications",
        "Offline Functionality",
        "User Authentication",
        "Real-time Updates"
      ],
      price: "Starting at $8,500",
      timeline: "6-10 weeks"
    },
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to increase your online presence and drive traffic.",
      icon: "📈",
      features: [
        "Search Engine Optimization",
        "Social Media Management",
        "Google Ads & PPC",
        "Email Marketing Campaigns",
        "Content Creation",
        "Analytics & Reporting"
      ],
      price: "Starting at $1,500/month",
      timeline: "Ongoing"
    },
    {
      title: "Brand Identity & Design",
      description: "Complete brand identity packages including logos, business cards, and marketing materials.",
      icon: "🎯",
      features: [
        "Logo Design & Brand Guidelines",
        "Business Card Design",
        "Marketing Material Design",
        "Social Media Graphics",
        "Brand Style Guide",
        "Print & Digital Assets"
      ],
      price: "Starting at $1,200",
      timeline: "1-2 weeks"
    },
    {
      title: "Maintenance & Support",
      description: "Ongoing website maintenance, updates, and technical support to keep your site running smoothly.",
      icon: "🔧",
      features: [
        "Regular Security Updates",
        "Performance Monitoring",
        "Content Updates",
        "Backup & Recovery",
        "Technical Support",
        "Feature Enhancements"
      ],
      price: "Starting at $200/month",
      timeline: "Ongoing"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Comprehensive digital solutions designed to grow your business and engage your customers
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-700 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl group"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="text-center mb-6">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
              </div>

              <div className="space-y-4 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-700/50 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-red-500 font-bold text-lg">{service.price}</div>
                    <div className="text-gray-400 text-sm">Timeline: {service.timeline}</div>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white py-3 rounded-full font-medium hover:from-red-700 hover:to-red-900 transition-all duration-200 transform hover:scale-105">
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="mt-20 text-center">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-300 mb-6">
              Every business is unique. We offer custom packages tailored to your specific needs and budget. 
              Let's discuss your project and create a solution that works perfectly for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-red-600 to-red-800 text-white px-8 py-3 rounded-full font-medium hover:from-red-700 hover:to-red-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Schedule Consultation
              </button>
              <button className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-full font-medium hover:border-red-500 hover:text-red-400 transition-all duration-200">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
