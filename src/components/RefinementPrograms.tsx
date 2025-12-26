import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RefinementPrograms = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const handleVehicleClick = (vehicleId: string) => {
    navigate(`/vehicle/${vehicleId}`);
  };

  const models = [
    {
      name: "BYD SONG PLUS DMI",
      image: "/比亚迪宋plusdmi-白底.png"
    },
    {
      name: "TOYOTA BZ4X",
      image: "/BZ4X-白底.png"
    },
    {
      name: "BYD ATTO3",
      image: "/BYD ATTO3-白底.png"
    },
    {
      name: "Li L7",
      image: "/理想L7-白底.png"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">REFINEMENT PROGRAMS</h2>
          <p className="text-lg text-gray-600">EXCLUSIVE FOR YOUR VEHICLE</p>
        </div>
        
        {/* Carousel Container */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {models.map((model, index) => (
              <div 
                key={index}
                onClick={() => handleVehicleClick(model.name)}
                className="group cursor-pointer"
              >
                <div className="mb-4 overflow-hidden">
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-black uppercase">
                    {model.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          
          {/* Navigation Buttons */}
          <button className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white text-black p-2 hover:bg-gray-200 transition-colors border border-gray-300">
            <ChevronLeft size={24} />
          </button>
          <button className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white text-black p-2 hover:bg-gray-200 transition-colors border border-gray-300">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default RefinementPrograms
