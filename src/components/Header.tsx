import { Menu, Globe, User, ShoppingBag } from 'lucide-react'

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Left: Hamburger Menu */}
          <button 
            className="p-3 text-white hover:bg-gray-800 transition-all duration-300 rounded-full"
            aria-label="Main menu"
          >
            <Menu size={22} className="transition-transform duration-300 hover:rotate-90" />
          </button>
          
          {/* Center: SinoGear Logo */}
          <div className="flex-1 flex justify-center">
            <a href="/" className="text-white text-3xl font-bold tracking-wider hover:opacity-90 transition-opacity duration-300">
              <span className="text-white">Sino</span>
              <span className="text-white font-extrabold">Gear</span>
            </a>
          </div>
          
          {/* Right: Functional Icons */}
          <div className="flex items-center space-x-5">
            <button 
              className="p-3 text-white hover:bg-gray-800 transition-all duration-300 rounded-full"
              aria-label="Language selection"
            >
              <Globe size={22} />
            </button>
            <button 
              className="p-3 text-white hover:bg-gray-800 transition-all duration-300 rounded-full"
              aria-label="User account"
            >
              <User size={22} />
            </button>
            <button 
              className="p-3 text-white hover:bg-gray-800 transition-all duration-300 rounded-full"
              aria-label="Shopping bag"
            >
              <ShoppingBag size={22} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header