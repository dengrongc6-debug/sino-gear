const MainNavigation = () => {
  return (
    <nav className="bg-white border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center space-x-16">
          {[
            'SUPERCARS',
            'TUNING', 
            'CLASSICS',
            'CARS4SALE'
          ].map((item, index) => (
            <a
              key={item}
              href="#"
              className={`text-black font-semibold uppercase tracking-wider hover:text-red-600 transition-colors relative ${
                index === 1 ? 'after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-0.5 after:bg-red-600' : ''
              }`}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default MainNavigation
