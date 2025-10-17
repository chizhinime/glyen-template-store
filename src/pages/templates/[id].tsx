import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import { useState } from "react";

const templates = [
  { 
    id: 1, 
    title: "Modern Portfolio", 
    price: 5000, 
    image: "/images/template1.jpg", 
    description: "A clean and elegant portfolio template for freelancers and designers.",
    category: "Portfolio",
    features: ["Responsive Design", "Dark/Light Mode", "Contact Form", "SEO Optimized", "Fast Loading"],
    rating: 4.8,
    reviews: 124,
    fileSize: "2.3 MB",
    lastUpdated: "2024-01-15"
  },
  { 
    id: 2, 
    title: "Startup Landing Page", 
    price: 7500, 
    image: "/images/template2.jpg", 
    description: "Perfect for startups, apps, and tech companies looking to make a strong first impression.",
    category: "Landing Page",
    features: ["Hero Section", "Features Grid", "Testimonials", "Pricing Table", "Newsletter Signup"],
    rating: 4.6,
    reviews: 89,
    fileSize: "3.1 MB",
    lastUpdated: "2024-01-10"
  },
  { 
    id: 3, 
    title: "E-Commerce Template", 
    price: 10000, 
    image: "/images/template3.jpg", 
    description: "A sleek template for showcasing and selling products online with modern shopping features.",
    category: "E-Commerce",
    features: ["Product Catalog", "Shopping Cart", "Checkout Process", "Product Filters", "Payment Integration"],
    rating: 4.9,
    reviews: 156,
    fileSize: "4.2 MB",
    lastUpdated: "2024-01-20"
  },
  { 
    id: 4, 
    title: "Personal Blog", 
    price: 4500, 
    image: "/images/template4.jpg", 
    description: "Ideal for writers and content creators who want a modern blog with excellent readability.",
    category: "Blog",
    features: ["Blog Layout", "Categories", "Tags", "Author Profile", "Social Sharing"],
    rating: 4.7,
    reviews: 203,
    fileSize: "1.8 MB",
    lastUpdated: "2024-01-08"
  },
  { 
    id: 5, 
    title: "Education Template", 
    price: 8000, 
    image: "/images/template5.jpg", 
    description: "Designed for schools, tutors, or online courses with structured learning paths.",
    category: "Education",
    features: ["Course Catalog", "Student Dashboard", "Progress Tracking", "Video Integration", "Quiz System"],
    rating: 4.5,
    reviews: 67,
    fileSize: "3.5 MB",
    lastUpdated: "2024-01-12"
  },
  { 
    id: 6, 
    title: "Coming Soon Page", 
    price: 3500, 
    image: "/images/template6.jpg", 
    description: "A minimal coming soon page to announce new launches and build anticipation.",
    category: "Landing Page",
    features: ["Countdown Timer", "Email Collection", "Social Links", "Background Video", "Mobile Optimized"],
    rating: 4.3,
    reviews: 45,
    fileSize: "1.2 MB",
    lastUpdated: "2024-01-05"
  },
];

export default function TemplateDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [activeTab, setActiveTab] = useState("overview");

  const template = templates.find((t) => t.id === Number(id));

  if (!template) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-green-50 flex items-center justify-center px-6">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Template Not Found</h1>
            <p className="text-gray-600 mb-8">The template you're looking for doesn't exist.</p>
            <button
              onClick={() => router.push("/templates")}
              className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors font-semibold"
            >
              Browse All Templates
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="bg-green-50 py-4">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="flex space-x-2 text-sm text-gray-600">
            <button onClick={() => router.push("/")} className="hover:text-green-600 transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => router.push("/templates")} className="hover:text-green-600 transition-colors">Templates</button>
            <span>/</span>
            <span className="text-green-600 font-medium">{template.title}</span>
          </nav>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={template.image}
                alt={template.title}
                className="w-full h-96 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((thumb) => (
                <div key={thumb} className="bg-white rounded-xl shadow-sm border border-green-200 p-2 cursor-pointer hover:border-green-400 transition-colors">
                  <div className="w-full h-24 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 text-sm font-medium">View {thumb}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  {template.category}
                </span>
                <div className="flex items-center space-x-1">
                  <svg className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span className="font-semibold text-gray-700">{template.rating}</span>
                  <span className="text-gray-500">({template.reviews} reviews)</span>
                </div>
              </div>
              
              <h1 className="text-4xl font-bold text-gray-800 mb-3">{template.title}</h1>
              <p className="text-lg text-gray-600 leading-relaxed">{template.description}</p>
            </div>

            {/* Price & Actions */}
            <div className="bg-green-50 rounded-2xl p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-gray-600 text-sm">Starting from</span>
                  <p className="text-3xl font-bold text-green-600">₦{template.price.toLocaleString()}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <p>File Size: {template.fileSize}</p>
                  <p>Updated: {template.lastUpdated}</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => router.push(`/checkout?templateId=${template.id}`)}
                  className="flex-1 bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-600 transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <span>Buy Now</span>
                </button>
                
                <button className="px-6 py-4 border-2 border-green-500 text-green-600 rounded-xl hover:bg-green-500 hover:text-white transition-all duration-300 font-semibold flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>Save</span>
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl shadow-sm border border-green-200 p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Template Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {template.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-sm border border-green-200 overflow-hidden">
          {/* Tab Headers */}
          <div className="border-b border-green-200">
            <div className="flex space-x-8 px-6">
              {["overview", "specifications", "reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 font-medium border-b-2 transition-colors capitalize ${
                    activeTab === tab
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-green-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "overview" && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  This {template.category.toLowerCase()} template is designed with modern web standards and best practices. 
                  It features a clean, professional design that works perfectly across all devices and screen sizes.
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Built with performance in mind, the template loads quickly and provides an excellent user experience. 
                  It's easy to customize with well-documented code and includes all the necessary sections for your {template.category.toLowerCase()} needs.
                </p>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Technical Details</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between border-b border-green-100 pb-2">
                      <span className="text-gray-600">Framework</span>
                      <span className="font-medium">React/Next.js</span>
                    </div>
                    <div className="flex justify-between border-b border-green-100 pb-2">
                      <span className="text-gray-600">CSS Framework</span>
                      <span className="font-medium">Tailwind CSS</span>
                    </div>
                    <div className="flex justify-between border-b border-green-100 pb-2">
                      <span className="text-gray-600">Responsive</span>
                      <span className="font-medium text-green-600">Yes</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Included Files</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between border-b border-green-100 pb-2">
                      <span className="text-gray-600">Source Code</span>
                      <span className="font-medium text-green-600">Included</span>
                    </div>
                    <div className="flex justify-between border-b border-green-100 pb-2">
                      <span className="text-gray-600">Documentation</span>
                      <span className="font-medium text-green-600">Detailed</span>
                    </div>
                    <div className="flex justify-between border-b border-green-100 pb-2">
                      <span className="text-gray-600">Support</span>
                      <span className="font-medium text-green-600">6 Months</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600">{template.rating}</div>
                    <div className="flex items-center justify-center space-x-1 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.floor(template.rating)
                              ? "text-yellow-500 fill-current"
                              : "text-gray-300"
                          }`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{template.reviews} reviews</div>
                  </div>
                </div>
                
                <div className="text-center py-8">
                  <p className="text-gray-600">Be the first to review this template!</p>
                  <button className="mt-3 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors">
                    Write a Review
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}