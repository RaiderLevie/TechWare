'use client';

import { useState } from 'react';

export default function About() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Lead Developer & Founder",
      image: "👨‍💻",
      description: "Full-stack developer with 8+ years of experience building scalable web applications and mobile apps.",
      skills: ["React", "Node.js", "Python", "AWS"],
      experience: "8+ years"
    },
    {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      image: "👩‍🎨",
      description: "Creative designer specializing in user experience and brand identity for small businesses.",
      skills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"],
      experience: "6+ years"
    },
    {
      name: "Mike Rodriguez",
      role: "Mobile Developer",
      image: "👨‍💼",
      description: "Expert in cross-platform mobile development with focus on performance and user engagement.",
      skills: ["React Native", "Flutter", "iOS", "Android"],
      experience: "5+ years"
    },
    {
      name: "Emily Davis",
      role: "Digital Marketing Specialist",
      image: "👩‍💼",
      description: "Marketing strategist helping businesses grow their online presence and reach new customers.",
      skills: ["SEO", "Social Media", "Google Ads", "Analytics"],
      experience: "4+ years"
    }
  ];

  const values = [
    {
      title: "Quality First",
      description: "We never compromise on quality. Every project is built with attention to detail and best practices.",
      icon: "⭐"
    },
    {
      title: "Client-Focused",
      description: "Your success is our success. We work closely with you to understand your goals and deliver results.",
      icon: "🤝"
    },
    {
      title: "Innovation",
      description: "We stay ahead of the curve with the latest technologies and design trends to give you a competitive edge.",
      icon: "🚀"
    },
    {
      title: "Transparency",
      description: "Clear communication, honest pricing, and regular updates throughout your project.",
      icon: "💎"
    }
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "5+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <section id="about" className="py-20 bg-gray-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">TechWare</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            We're a passionate team of developers, designers, and marketers dedicated to helping small businesses 
            thrive in the digital world through innovative web and mobile solutions.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-700 mx-auto rounded-full"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-red-500 mb-2">{stat.number}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="mb-20">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    TechWare was founded in 2019 with a simple mission: to help small businesses compete 
                    in the digital marketplace. We noticed that many local businesses were struggling to 
                    establish their online presence, often being overshadowed by larger competitors.
                  </p>
                  <p>
                    Our team combines technical expertise with a deep understanding of small business needs. 
                    We've worked with restaurants, retail stores, service providers, and more, helping them 
                    build websites and apps that not only look great but drive real business results.
                  </p>
                  <p>
                    Today, we're proud to have helped over 50 businesses transform their digital presence 
                    and grow their revenue through our custom solutions.
                  </p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-8xl mb-4">🏢</div>
                <div className="text-gray-400 text-sm">Founded in 2019</div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Our Values</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h4 className="text-xl font-bold text-white mb-3">{value.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Meet Our Team</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              The talented individuals behind TechWare's success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
                onMouseEnter={() => setHoveredCard(index + 10)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h4 className="text-xl font-bold text-white mb-2">{member.name}</h4>
                <div className="text-red-400 font-semibold mb-3">{member.role}</div>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{member.description}</p>
                <div className="mb-4">
                  <div className="text-gray-400 text-xs mb-2">Experience: {member.experience}</div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {member.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="bg-gray-800/50 text-gray-300 text-xs px-2 py-1 rounded border border-gray-600/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Work With Us?
            </h3>
            <p className="text-gray-300 mb-6">
              Let's discuss your project and see how we can help your business grow. 
              We're here to answer any questions and provide a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-red-600 to-red-800 text-white px-8 py-3 rounded-full font-medium hover:from-red-700 hover:to-red-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Schedule Consultation
              </button>
              <button className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-full font-medium hover:border-red-500 hover:text-red-400 transition-all duration-200">
                View Our Work
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
