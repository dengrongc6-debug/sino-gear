import { Facebook, Linkedin, Youtube, MessageCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()

  const handleNavigation = (path: string) => {
    navigate(path)
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold mb-4">Social Media</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors">
                <Youtube size={20} />
              </a>
              <a href="https://wa.me/8613800000000" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleNavigation('/')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/about')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/catalog')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Vehicle Catalog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/export-process')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Export Process
                </button>
              </li>
            </ul>
          </div>
          
          {/* Vehicle Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">Vehicle Categories</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleNavigation('/catalog?category=electric-suvs')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Electric SUVs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/catalog?category=ev-sedans')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  EV Sedans
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/catalog?category=pickups')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Pickups
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/catalog?category=vans-mpvs')}
                  className="text-sm text-gray-300 hover:text-white transition-colors text-left"
                >
                  Vans & MPVs
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Contact Us Row */}
        <div className="mb-8 pt-8 border-t border-gray-700">
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-300">
              <p>📍 Address: 123 Automotive Street, Shanghai, China</p>
              <p>📞 Phone: +86 21 1234 5678</p>
              <p>💬 WhatsApp: +86 138 0000 0000</p>
              <p>📧 Email: info@sinogear-auto.com</p>
            </div>
          </div>
        </div>
        
        {/* Copyright and Legal Links */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2025 Sino Gear Auto. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <button 
                onClick={() => handleNavigation('/disclaimer')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Disclaimer
              </button>
              <button 
                onClick={() => handleNavigation('/privacy')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => handleNavigation('/terms')}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
