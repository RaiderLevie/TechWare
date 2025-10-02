'use client';

import { useState } from 'react';

export default function Portfolio() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const portfolioItems = [
    {
      title: "Bella's Bakery",
      category: "website",
      description: "A beautiful e-commerce website for a local bakery with online ordering, custom cake builder, and delivery scheduling.",
      image: "🥐",
      technologies: ["React", "Node.js", "Stripe", "MongoDB"],
      results: "300% increase in online orders",
      link: "#",
      featured: true
    },
    {
      title: "FitLife Gym App",
      category: "mobile",
      description: "Cross-platform mobile app for a local gym with workout tracking, class booking, and member management.",
      image: "💪",
      technologies: ["React Native", "Firebase", "Stripe"],
      results: "5x more member engagement",
      link: "#",
      featured: true
    },
    {
      title: "TechStart Consulting",
      category: "website",
      description: "Professional business website with lead generation forms, service pages, and client testimonials.",
      image: "💼",
      technologies: ["Next.js", "Tailwind CSS", "Vercel"],
      results: "250% increase in leads",
      link: "#",
      featured: false
    },
    {
      title: "Coffee Corner App",
      category: "mobile",
      description: "Mobile ordering app for a coffee shop with loyalty program, custom drinks, and pickup scheduling.",
      image: "☕",
      technologies: ["Flutter", "Firebase", "PayPal"],
      results: "Revolutionized ordering system",
      link: "#",
      featured: true
    },
    {
      title: "Green Thumb Nursery",
      category: "website",
      description: "E-commerce website for a plant nursery with plant care guides, seasonal collections, and local delivery.",
      image: "🌱",
      technologies: ["WordPress", "WooCommerce", "Custom CSS"],
      results: "400% increase in online sales",
      link: "#",
      featured: false
    },
    {
      title: "Artisan Crafts Store",
      category: "website",
      description: "Online marketplace for handmade crafts with vendor management, custom product configurator, and reviews.",
      image: "🎨",
      technologies: ["Shopify", "Custom Apps", "Analytics"],
      results: "Multi-vendor platform success",
      link: "#",
      featured: false
    },
    {
      title: "PetCare Mobile App",
      category: "mobile",
      description: "Pet care management app with vet appointments, medication reminders, and health tracking.",
      image: "🐕",
      technologies: ["React Native", "AWS", "Push Notifications"],
      results: "10,000+ downloads",
      link: "#",
      featured: true
    },
    {
      title: "Local Restaurant Chain",
      category: "website",
      description: "Multi-location restaurant website with online ordering, table reservations, and loyalty program integration.",
      image: "🍽️",
      technologies: ["Vue.js", "Laravel", "MySQL"],
      results: "Streamlined operations",
      link: "#",
      featured: false
    },
    {
      title: "Wellness Center Platform",
      category: "website",
      description: "Comprehensive wellness platform with class booking, instructor profiles, and payment processing.",
      image: "🧘",
      technologies: ["React", "Node.js", "Stripe", "AWS"],
      results: "Complete digital transformation",
      link: "#",
      featured: false
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'website', label: 'Websites' },
    { id: 'mobile', label: 'Mobile Apps' }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-gray-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Explore our recent projects and see how we've helped businesses grow and succeed
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-700 mx-auto rounded-full"></div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-lg'
                  : 'border-2 border-gray-600 text-gray-300 hover:border-red-500 hover:text-red-400'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl group"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Featured Badge */}
              {item.featured && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-red-600 to-red-800 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Featured
                </div>
              )}

              <div className="text-center mb-6">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.image}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{item.description}</p>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-red-400 font-semibold mb-3">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gray-800/50 text-gray-300 text-xs px-3 py-1 rounded-full border border-gray-600/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div className="mb-6">
                <h4 className="text-red-400 font-semibold mb-2">Results:</h4>
                <p className="text-gray-300 text-sm font-medium">{item.results}</p>
              </div>

              {/* Action Button */}
              <div className="border-t border-gray-700/50 pt-6">
                <button className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white py-3 rounded-full font-medium hover:from-red-700 hover:to-red-900 transition-all duration-200 transform hover:scale-105">
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-300 mb-6">
              Join the growing list of successful businesses we've helped. Let's create something amazing together 
              and take your business to the next level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-red-600 to-red-800 text-white px-8 py-3 rounded-full font-medium hover:from-red-700 hover:to-red-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Start Your Project
              </button>
              <button className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-full font-medium hover:border-red-500 hover:text-red-400 transition-all duration-200">
                View All Projects
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
