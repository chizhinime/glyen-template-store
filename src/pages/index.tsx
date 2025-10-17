import Navbar from "@/components/Navbar";
import TemplateCard from "@/components/TemplateCard";

const templates = [
  { 
    id: 1, 
    title: "Modern Portfolio", 
    price: 5000, 
    image: "/images/template1.jpg",
    category: "Portfolio",
    rating: 4.8
  },
  { 
    id: 2, 
    title: "Startup Landing Page", 
    price: 7500, 
    image: "/images/template2.jpg",
    category: "Landing Page",
    rating: 4.6
  },
  { 
    id: 3, 
    title: "E-Commerce Template", 
    price: 10000, 
    image: "/images/template3.jpg",
    category: "E-Commerce",
    rating: 4.9
  },
  { 
    id: 4, 
    title: "Blog Template", 
    price: 4500, 
    image: "/images/template4.jpg",
    category: "Blog",
    rating: 4.7
  },
  { 
    id: 5, 
    title: "Restaurant Website", 
    price: 8500, 
    image: "/images/template5.jpg",
    category: "Business",
    rating: 4.5
  },
  { 
    id: 6, 
    title: "Agency Template", 
    price: 9000, 
    image: "/images/template6.jpg",
    category: "Agency",
    rating: 4.8
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            <span>Amazing templates for your next project</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-800">
            Build Your Dream
            <span className="text-green-600 block">Website Today</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Beautiful, responsive website templates at affordable prices. 
            Launch your online presence in minutes, not days.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-600 transition-all duration-300 font-semibold text-lg flex items-center space-x-2 shadow-lg hover:shadow-xl">
              <span>Browse Templates</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            
            <button className="border-2 border-green-500 text-green-600 px-8 py-4 rounded-xl hover:bg-green-500 hover:text-white transition-all duration-300 font-semibold text-lg">
              Watch Demo
            </button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-gray-600">Templates</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">2K+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">4.9★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Featured <span className="text-green-600">Templates</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Handcrafted templates designed to help you stand out. 
            Fully responsive and easy to customize.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {['All', 'Portfolio', 'Landing Page', 'E-Commerce', 'Blog', 'Business'].map((category) => (
            <button
              key={category}
              className="px-6 py-2 rounded-full border border-green-200 text-green-700 hover:bg-green-500 hover:text-white transition-all duration-300 font-medium"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <TemplateCard key={template.id} {...template} />
          ))}
        </section>

        {/* CTA Section */}
        <section className="text-center mt-16 bg-green-50 rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            We offer custom template design services to bring your unique vision to life.
          </p>
          <button className="bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-600 transition-all duration-300 font-semibold text-lg">
            Request Custom Design
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-2xl font-bold">GlyenStudio</span>
            </div>
            <p className="text-gray-400">
              Creating beautiful websites that drive results.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-green-400 transition-colors">Templates</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Custom Design</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Themes</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-green-400 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-green-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors">Community</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; 2025 GlyenStudio. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}