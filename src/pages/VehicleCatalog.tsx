import React, { useState } from 'react'
import { ArrowLeft, Search, Filter } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const VehicleCatalog = () => {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Vehicles' },
    { id: 'electric-suvs', name: 'Electric SUVs' },
    { id: 'ev-sedans', name: 'EV Sedans' },
    { id: 'pickups', name: 'Pickups' },
    { id: 'vans-mpvs', name: 'Vans & MPVs' }
  ]

  const vehicles = [
    {
      id: 1,
      name: 'LEOPARD 5',
      category: 'electric-suvs',
      price: 'Starting from $45,000',
      image: '/豹5.jpg',
      description: 'Powerful hybrid SUV with exceptional off-road capabilities',
      specs: ['Hybrid Engine', '5 Seats', 'AWD', '500km Range']
    },
    {
      id: 2,
      name: 'LEOPARD 8',
      category: 'electric-suvs',
      price: 'Starting from $65,000',
      image: '/豹8.jpg',
      description: 'Premium flagship SUV with advanced technology and luxury features',
      specs: ['Electric Motor', '7 Seats', 'AWD', '600km Range']
    },
    {
      id: 3,
      name: 'JETOUR T2',
      category: 'electric-suvs',
      price: 'Starting from $38,000',
      image: '/捷途山海T2.jpg',
      description: 'Exploring the mountains and sea with powerful performance',
      specs: ['Hybrid Engine', '5 Seats', 'AWD', '450km Range']
    },
    {
      id: 4,
      name: 'BYD SONG PLUS DMI',
      category: 'electric-suvs',
      price: 'Starting from $32,000',
      image: '/比亚迪宋plusdmi-白底.png',
      description: 'Efficient hybrid SUV with advanced technology',
      specs: ['Hybrid Engine', '5 Seats', 'FWD', '1100km Range']
    },
    {
      id: 5,
      name: 'TOYOTA BZ4X',
      category: 'electric-suvs',
      price: 'Starting from $42,000',
      image: '/BZ4X-白底.png',
      description: 'Reliable electric SUV with Toyota quality',
      specs: ['Electric Motor', '5 Seats', 'AWD', '500km Range']
    },
    {
      id: 6,
      name: 'BYD ATTO3',
      category: 'electric-suvs',
      price: 'Starting from $35,000',
      image: '/BYD ATTO3-白底.png',
      description: 'Compact electric SUV perfect for city driving',
      specs: ['Electric Motor', '5 Seats', 'FWD', '420km Range']
    }
  ]

  const filteredVehicles = selectedCategory === 'all' 
    ? vehicles 
    : vehicles.filter(vehicle => vehicle.category === selectedCategory)

  const handleVehicleClick = (vehicleId: number) => {
    navigate(`/vehicle/${vehicleId}`)
  }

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
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-black mb-6">Vehicle Catalog</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive selection of premium Chinese vehicles available for export
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 font-semibold uppercase tracking-wider transition-colors ${
                selectedCategory === category.id
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search vehicles..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black"
            />
          </div>
          <button className="flex items-center justify-center px-6 py-3 bg-gray-200 text-black font-semibold hover:bg-gray-300 transition-colors rounded-lg">
            <Filter size={20} className="mr-2" />
            Filters
          </button>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            Showing {filteredVehicles.length} vehicles
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map(vehicle => (
            <div 
              key={vehicle.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => handleVehicleClick(vehicle.id)}
            >
              <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-black mb-2">{vehicle.name}</h3>
                <p className="text-gray-600 mb-4 text-sm">{vehicle.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {vehicle.specs.map((spec, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-black">{vehicle.price}</span>
                  <button className="bg-black text-white px-4 py-2 text-sm font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredVehicles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600 mb-4">No vehicles found in this category.</p>
            <button 
              onClick={() => setSelectedCategory('all')}
              className="bg-black text-white px-6 py-2 font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
            >
              View All Vehicles
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default VehicleCatalog