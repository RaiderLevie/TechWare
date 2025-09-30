import Navbar from './Components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <Navbar />
      
      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            We Design & Build
            <span className="block bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Digital Solutions
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Creating stunning websites and mobile apps for small businesses. 
            We bring your vision to life with modern design and cutting-edge technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-red-600 to-red-800 text-white px-8 py-3 rounded-full text-lg font-medium hover:from-red-700 hover:to-red-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Start Your Project
            </button>
            <button className="border-2 border-gray-600 text-gray-300 px-8 py-3 rounded-full text-lg font-medium hover:border-red-500 hover:text-red-400 transition-all duration-200">
              View Our Work
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
