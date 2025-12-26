import React from 'react'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()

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
          <h1 className="text-5xl font-bold text-black mb-6">About Sino Gear</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in premium vehicle exports from China to the world
          </p>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-black mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded with a vision to bridge the gap between Chinese automotive excellence and global demand, 
              Sino Gear has established itself as a leading vehicle export company. We specialize in providing 
              high-quality Chinese vehicles to international markets.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              With years of experience in the automotive export industry, we have built strong relationships 
              with major Chinese manufacturers and developed a deep understanding of international market requirements.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our commitment to quality, transparency, and customer satisfaction has made us the preferred choice 
              for businesses and individuals seeking Chinese vehicles worldwide.
            </p>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-black mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              To deliver exceptional Chinese vehicles to global markets with unmatched service quality, 
              competitive pricing, and complete customer satisfaction.
            </p>
            
            <h3 className="text-xl font-bold text-black mb-4 mt-8">Our Values</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-black font-bold mr-2">•</span>
                <span><strong>Quality First:</strong> Every vehicle undergoes rigorous inspection</span>
              </li>
              <li className="flex items-start">
                <span className="text-black font-bold mr-2">•</span>
                <span><strong>Transparency:</strong> Clear pricing and honest communication</span>
              </li>
              <li className="flex items-start">
                <span className="text-black font-bold mr-2">•</span>
                <span><strong>Customer Focus:</strong> Your satisfaction is our priority</span>
              </li>
              <li className="flex items-start">
                <span className="text-black font-bold mr-2">•</span>
                <span><strong>Global Reach:</strong> Serving customers worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="bg-gray-100 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-black text-center mb-12">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-black mb-2">5000+</div>
              <div className="text-gray-600">Vehicles Exported</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">50+</div>
              <div className="text-gray-600">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">15+</div>
              <div className="text-gray-600">Brand Partners</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">98%</div>
              <div className="text-gray-600">Customer Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-black mb-6">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have chosen Sino Gear for their vehicle export needs. 
            Contact us today to learn more about our services and available inventory.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="bg-black text-white px-8 py-3 font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
          >
            Explore Our Inventory
          </button>
        </div>
      </div>
    </div>
  )
}

export default About