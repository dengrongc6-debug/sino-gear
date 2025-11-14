import { ChevronLeft, ChevronRight } from 'lucide-react'

const SuperboatCarousel = () => {
  const superboats = [
    {
      name: "SinoGear POWER 800 CROSS TOP",
      edition: "Arctic White Edition",
      image: "autoexport_power_cross_cabin_sport_red_automotive.jpg"
    },
    {
      name: "SinoGear LUXURY 900 SUN-TOP",
      edition: "Steel Grey Edition",
      image: "autoexport-luxury-900-automotive-silver-aerial.jpg"
    },
    {
      name: "SinoGear TURBO 1000 XC CROSS CABIN",
      edition: "Arctic White Edition",
      image: "autoexport_turbo_xc_steel_grey_automotive_workshop.jpg"
    },
    {
      name: "SinoGear SPORT 1200 XC",
      edition: "Racing Red Edition",
      image: "autoexport-sport-1200-xc-racing-red-automotive-exterior.jpg"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-2">DRIVE YOUR DREAM</h2>
        </div>
        
        {/* Carousel Container */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {superboats.map((boat, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="mb-4 overflow-hidden">
                  <img
                    src={boat.image}
                    alt={boat.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-black uppercase leading-tight">
                    {boat.name}
                  </h3>
                  <p className="text-sm text-gray-600">{boat.edition}</p>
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

export default SuperboatCarousel
