'use client';

import { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import Contact from '../Components/Contact';

export default function ContactPage() {
  const [selectedPackage, setSelectedPackage] = useState<string>('');

  useEffect(() => {
    // Get package from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const packageParam = urlParams.get('package');
    if (packageParam) {
      setSelectedPackage(packageParam);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      {selectedPackage && (
        <div className="bg-gradient-to-r from-red-600/20 to-red-800/20 border-b border-red-500/30 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-white">
              <span className="font-semibold">Selected Package:</span> {selectedPackage.charAt(0).toUpperCase() + selectedPackage.slice(1)} Package
            </p>
          </div>
        </div>
      )}
      <Contact />
    </div>
  );
}
