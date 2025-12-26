import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CarShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const handleVehicleClick = (vehicleId: string) => {
    navigate(`/vehicle/${vehicleId}`);
  };

  const carModels = [
    {
      name: "LEOPARD 5",
      description: "Powerful hybrid SUV with exceptional off-road capabilities",
      image: "/豹5.jpg",
      layout: "half"
    },
    {
      name: "LEOPARD 8", 
      description: "Premium flagship SUV with advanced technology and luxury features",
      image: "/豹8.jpg",
      layout: "half"
    },
    {
      name: "JETOUR T2",
      description: "Exploring the mountains and sea with powerful performance",
      image: "/捷途山海T2.jpg",
      layout: "full"
    }
  ]

  return (
    <section className="py-20 bg-gray-100">
      <div className="w-full">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">FEATURED VEHICLES</h2>
          <p className="text-lg text-gray-600">Explore our premium selection of export vehicles</p>
        </div>
        
        {/* Car Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {carModels.map((car, index) => (
            <div 
              key={index} 
              className={`overflow-hidden relative group ${car.layout === 'full' ? 'md:col-span-2' : ''}`}
            >
              <img
                src={car.image}
                alt={`${car.name} SUV`}
                className="w-full h-full min-h-[400px] object-cover hover:scale-105 transition-transform duration-500"
              />
              {/* Button Overlay on Image */}
              {(car.name === "LEOPARD 5" || car.name === "LEOPARD 8") && (
                <div className="absolute inset-x-0 bottom-8 flex justify-center z-10">
                  <button className="bg-white text-black px-6 py-2 text-lg font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors shadow-lg">
                    {car.name}
                  </button>
                </div>
              )}
              {car.name === "JETOUR T2" && (
                <div className="absolute inset-x-0 bottom-8 flex justify-center z-10">
                  <button className="bg-white text-black px-6 py-2 text-lg font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors shadow-lg">
                    Jetour Travelers
                  </button>
                </div>
              )}
              <div className="p-6 text-center bg-white">
                <h3 className="text-xl font-bold text-black mb-2">{car.name}</h3>
                <p className="text-gray-600 mb-4">{car.description}</p>
                <button 
                    onClick={() => handleVehicleClick(car.id)}
                    className="bg-black text-white px-6 py-2 font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                  >
                    EXPLORE
                  </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CarShowcase