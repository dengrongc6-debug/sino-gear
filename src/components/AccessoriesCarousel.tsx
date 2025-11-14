import { ChevronLeft, ChevronRight } from 'lucide-react'

const AccessoriesCarousel = () => {
  const accessories = [
    {
      name: "BYD SONG PLUS DMI",
      description: "for automotive electronics systems",
      image: "宋plus dmi-新车.png"
    },
    {
      name: "BYD YUAN UP",
      description: "suitable for all vehicle components",
      image: "元UP.png"
    },
    {
      name: "ZEEKR 001",
      description: "for car wiring systems",
      image: "极氪001.png"
    },
    {
      name: "Toyota BZ4X",
      description: "for automobile protection",
      image: "丰田 BZ4X.png"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-2">BRAND-NEW VEHICLES FOR EXPORT</h2>
          <p className="text-lg text-gray-600">AVAILABLE NOW</p>
        </div>
        
        {/* Carousel Container */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {accessories.map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="mb-4 overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-black uppercase leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Navigation Buttons */}
          <button className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-black text-white p-2 hover:bg-gray-800 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <button className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-black text-white p-2 hover:bg-gray-800 transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default AccessoriesCarousel
