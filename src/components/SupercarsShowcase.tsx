import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react'

const SupercarsShowcase = () => {
  const navigate = useNavigate();

  const handleVehicleClick = (vehicleId: string) => {
    navigate(`/vehicle/${vehicleId}`);
  };
  const equipment = [
    {
      name: "TOYOTA COROLLA",
      subtitle: "Supercar Series - Ferrari 488 GTB",
      image: "/丰田卡罗拉白底.png"
    },
    {
      name: "HYUNDAI ELANTRA",
      subtitle: "Luxury Car Series - Lamborghini Huracán",
      image: "/现代伊兰特白底.png"
    },
    {
      name: "BMW iX3",
      subtitle: "Sports Car Series - Porsche 911 Turbo",
      image: "/宝马ix3白底.png"
    },
    {
      name: "AUDI E5 SPORTBACK",
      subtitle: "Elite Car Series - McLaren 720S",
      image: "/奥迪E5.png"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-4">SinoGear Used Cars</h2>
          <p className="text-gray-600 text-lg">World-class supercar collection, the perfect blend of speed and passion</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {equipment.map((item, index) => (
            <div 
              key={index}
              onClick={() => handleVehicleClick(item.name.toLowerCase().replace(' ', '-'))}
              className="group cursor-pointer"
            >
              <div className="mb-6 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-black uppercase">
                  {item.name}
                </h3>
                {item.subtitle && (
                  <p className="text-gray-600">{item.subtitle}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SupercarsShowcase
