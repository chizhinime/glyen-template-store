import { useRouter } from "next/router";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

const templates = [
  { 
    id: 1, 
    title: "Modern Portfolio", 
    price: 5000,
    image: "/images/template1.jpg",
    description: "A clean and elegant portfolio template for freelancers and designers."
  },
  { 
    id: 2, 
    title: "Startup Landing Page", 
    price: 7500,
    image: "/images/template2.jpg",
    description: "Perfect for startups, apps, and tech companies."
  },
  { 
    id: 3, 
    title: "E-Commerce Template", 
    price: 10000,
    image: "/images/template3.jpg",
    description: "A sleek template for showcasing and selling products online."
  },
  { 
    id: 4, 
    title: "Personal Blog", 
    price: 4500,
    image: "/images/template4.jpg",
    description: "Ideal for writers and content creators who want a modern blog."
  },
  { 
    id: 5, 
    title: "Education Template", 
    price: 8000,
    image: "/images/template5.jpg",
    description: "Designed for schools, tutors, or online courses."
  },
  { 
    id: 6, 
    title: "Coming Soon Page", 
    price: 3500,
    image: "/images/template6.jpg",
    description: "A minimal coming soon page to announce new launches."
  },
];

export default function Checkout() {
  const router = useRouter();
  const { templateId } = router.query;
  const [template, setTemplate] = useState<any>(null);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (templateId) {
      const found = templates.find((t) => t.id === Number(templateId));
      setTemplate(found || null);
    }
  }, [templateId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePaystackPayment = async () => {
    if (!formData.email || !formData.firstName || !formData.lastName) {
      alert("Please fill in all required fields");
      return;
    }

    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      // TODO: Replace with actual Paystack integration
      // Example Paystack integration would go here:
      /*
      const handler = PaystackPop.setup({
        key: 'pk_test_your_public_key',
        email: formData.email,
        amount: template.price * 100, // Paystack expects amount in kobo
        currency: 'NGN',
        ref: '' + Math.floor((Math.random() * 1000000000) + 1),
        callback: function(response) {
          alert('Payment complete! Reference: ' + response.reference);
          router.push('/success');
        },
        onClose: function() {
          alert('Payment window closed.');
          setIsProcessing(false);
        }
      });
      handler.openIframe();
      */
      
      alert(`Payment processing for ${template.title} - ₦${template.price.toLocaleString()}`);
      setIsProcessing(false);
      router.push('/success');
    }, 2000);
  };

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
            <h1 className="text-2xl font-bold text-gray-800 mb-4">No Template Selected</h1>
            <p className="text-gray-600 mb-8">Please select a template to proceed with checkout.</p>
            <button
              onClick={() => router.push("/templates")}
              className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors font-semibold"
            >
              Browse Templates
            </button>
          </div>
        </div>
      </>
    );
  }

  const subtotal = template.price;
  const serviceFee = 100;
  const total = subtotal + serviceFee;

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
            <span className="text-green-600 font-medium">Checkout</span>
          </nav>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Complete Your Purchase</h1>
        <p className="text-gray-600 text-center mb-8">Secure checkout with Paystack</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Order Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg border border-green-200 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
              
              {/* Template Item */}
              <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-xl mb-4">
                <div className="w-16 h-16 bg-green-200 rounded-lg flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{template.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-1">{template.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">₦{template.price.toLocaleString()}</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 border-t border-green-200 pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service Fee</span>
                  <span>₦{serviceFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-800 border-t border-green-200 pt-3">
                  <span>Total</span>
                  <span className="text-green-600">₦{total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Security Features */}
            <div className="bg-green-50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Secure Checkout</span>
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>SSL Encrypted</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Paystack Secure</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>PCI Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Money Back Guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-green-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Payment Information</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-colors"
                  placeholder="+234 800 000 0000"
                />
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Payment Method
                </label>
                <div className="border border-green-200 rounded-xl p-4 bg-green-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-6 bg-orange-500 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">PS</span>
                      </div>
                      <span className="font-medium text-gray-800">Paystack</span>
                    </div>
                    <div className="flex items-center space-x-2 text-green-600">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm font-medium">Secure</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Pay with card, bank transfer, or mobile money
                  </p>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 text-green-600 border-green-300 rounded focus:ring-green-500"
                  required
                />
                <label className="text-sm text-gray-600">
                  I agree to the{" "}
                  <a href="#" className="text-green-600 hover:text-green-700 font-medium">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-green-600 hover:text-green-700 font-medium">
                    Privacy Policy
                  </a>
                </label>
              </div>

              {/* Payment Button */}
              <button
                type="button"
                onClick={handlePaystackPayment}
                disabled={isProcessing}
                className="w-full bg-green-500 text-white py-4 px-6 rounded-xl hover:bg-green-600 disabled:bg-green-400 disabled:cursor-not-allowed transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Pay ₦{total.toLocaleString()}</span>
                  </>
                )}
              </button>

              <p className="text-center text-sm text-gray-500">
                You'll be redirected to Paystack to complete your payment securely
              </p>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}