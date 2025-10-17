import Navbar from "@/components/Navbar";
import TemplateCard from "@/components/TemplateCard";
import { useState } from "react";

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
    title: "Personal Blog", 
    price: 4500, 
    image: "/images/template4.jpg",
    category: "Blog",
    rating: 4.7
  },
  { 
    id: 5, 
    title: "Education Template", 
    price: 8000, 
    image: "/images/template5.jpg",
    category: "Business",
    rating: 4.5
  },
  { 
    id: 6, 
    title: "Coming Soon Page", 
    price: 3500, 
    image: "/images/template6.jpg",
    category: "Landing Page",
    rating: 4.3
  },
  { 
    id: 7, 
    title: "Restaurant Website", 
    price: 8500, 
    image: "/images/template7.jpg",
    category: "Business",
    rating: 4.8
  },
  { 
    id: 8, 
    title: "Agency Template", 
    price: 9000, 
    image: "/images/template8.jpg",
    category: "Portfolio",
    rating: 4.9
  },
  { 
    id: 9, 
    title: "Medical Template", 
    price: 7500, 
    image: "/images/template9.jpg",
    category: "Business",
    rating: 4.6
  },
];

const categories = ["All", "Portfolio", "Landing Page", "E-Commerce", "Blog", "Business"];

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const filteredTemplates = templates
    .filter(template => 
      selectedCategory === "All" || template.category === selectedCategory
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            Explore Our <span className="text-green-600">Templates</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover beautifully crafted templates for every need. 
            Fully responsive, customizable, and ready to launch.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-green-500 text-white shadow-lg"
                    : "bg-white text-green-600 border border-green-200 hover:bg-green-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-3 bg-white border border-green-200 rounded-xl px-4 py-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
            </svg>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none focus:ring-0 text-green-700 font-medium"
            >
              <option value="default">Sort by</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-green-600">{filteredTemplates.length}</span> templates
            {selectedCategory !== "All" && (
              <span> in <span className="font-semibold text-green-600">{selectedCategory}</span></span>
            )}
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <TemplateCard key={template.id} {...template} />
          ))}
        </div>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No templates found</h3>
            <p className="text-gray-600 mb-6">Try selecting a different category or adjusting your filters.</p>
            <button 
              onClick={() => setSelectedCategory("All")}
              className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors font-medium"
            >
              Show All Templates
            </button>
          </div>
        )}

        {/* Load More Section */}
        {filteredTemplates.length > 0 && (
          <div className="text-center mt-16">
            <p className="text-gray-600 mb-6">Showing {filteredTemplates.length} of {templates.length} templates</p>
            <button className="border-2 border-green-500 text-green-600 px-8 py-3 rounded-xl hover:bg-green-500 hover:text-white transition-all duration-300 font-semibold">
              Load More Templates
            </button>
          </div>
        )}
      </main>

      {/* Newsletter Section */}
      <section className="bg-green-50 py-16 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Get New Templates First
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Be the first to know when we release new templates. Join our newsletter for updates and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl border border-green-200 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            />
            <button className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors font-semibold whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}