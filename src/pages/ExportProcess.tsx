import React from 'react'
import { ArrowLeft, CheckCircle, Truck, FileText, DollarSign, Shield } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const ExportProcess = () => {
  const navigate = useNavigate()

  const steps = [
    {
      icon: <FileText size={32} />,
      title: 'Vehicle Selection',
      description: 'Browse our extensive catalog and select your preferred vehicle model and specifications.'
    },
    {
      icon: <DollarSign size={32} />,
      title: 'Price Quotation',
      description: 'Receive a detailed quotation including vehicle price, shipping costs, and documentation fees.'
    },
    {
      icon: <CheckCircle size={32} />,
      title: 'Order Confirmation',
      description: 'Confirm your order and make the initial payment to secure your vehicle.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Documentation',
      description: 'We handle all necessary export documentation, customs clearance, and certification.'
    },
    {
      icon: <Truck size={32} />,
      title: 'Shipping & Delivery',
      description: 'Your vehicle is shipped to your destination port with full tracking and insurance coverage.'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </button>

        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-black mb-6">Export Process</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A seamless and transparent process for exporting Chinese vehicles to your destination
          </p>
        </div>

        {/* Process Steps */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-black text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-black text-white p-4 rounded-full">
                    {step.icon}
                  </div>
                </div>
                <div className="relative">
                  <h3 className="text-lg font-bold text-black mb-3">
                    Step {index + 1}
                  </h3>
                  <h4 className="text-lg font-semibold text-black mb-3">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gray-300 -translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Services Included */}
        <div className="bg-gray-100 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-black text-center mb-12">Services Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <CheckCircle className="mx-auto mb-4 text-green-600" size={40} />
              <h3 className="text-lg font-bold text-black mb-2">Quality Inspection</h3>
              <p className="text-gray-600 text-sm">Thorough vehicle inspection and certification</p>
            </div>
            <div className="text-center">
              <CheckCircle className="mx-auto mb-4 text-green-600" size={40} />
              <h3 className="text-lg font-bold text-black mb-2">Export Documentation</h3>
              <p className="text-gray-600 text-sm">Complete paperwork and customs clearance</p>
            </div>
            <div className="text-center">
              <CheckCircle className="mx-auto mb-4 text-green-600" size={40} />
              <h3 className="text-lg font-bold text-black mb-2">Shipping Insurance</h3>
              <p className="text-gray-600 text-sm">Full coverage during transit</p>
            </div>
            <div className="text-center">
              <CheckCircle className="mx-auto mb-4 text-green-600" size={40} />
              <h3 className="text-lg font-bold text-black mb-2">Port Handling</h3>
              <p className="text-gray-600 text-sm">Professional loading and port logistics</p>
            </div>
            <div className="text-center">
              <CheckCircle className="mx-auto mb-4 text-green-600" size={40} />
              <h3 className="text-lg font-bold text-black mb-2">Tracking Service</h3>
              <p className="text-gray-600 text-sm">Real-time shipment tracking</p>
            </div>
            <div className="text-center">
              <CheckCircle className="mx-auto mb-4 text-green-600" size={40} />
              <h3 className="text-lg font-bold text-black mb-2">Customer Support</h3>
              <p className="text-gray-600 text-sm">24/7 assistance throughout the process</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-black text-center mb-12">Typical Timeline</h2>
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="font-semibold text-black">Order Confirmation</span>
                <span className="text-gray-600">1-2 business days</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="font-semibold text-black">Documentation Processing</span>
                <span className="text-gray-600">3-5 business days</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="font-semibold text-black">Vehicle Preparation</span>
                <span className="text-gray-600">5-7 business days</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="font-semibold text-black">Shipping Transit</span>
                <span className="text-gray-600">15-30 days (depending on destination)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-black">Port Clearance & Delivery</span>
                <span className="text-gray-600">2-5 business days</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-black text-white rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Export Your Vehicle?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our export specialists today for a personalized consultation and detailed quotation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/')}
              className="bg-white text-black px-8 py-3 font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors"
            >
              Browse Vehicles
            </button>
            <button className="border border-white text-white px-8 py-3 font-semibold uppercase tracking-wider hover:bg-white hover:text-black transition-colors">
              Contact Export Team
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExportProcess