import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  Share2, 
  Heart, 
  CheckCircle, 
  Star,
  Settings,
  Wrench,
  Shield,
  Truck,
  Package,
  Clock,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
  Zap,
  Gauge,
  Fuel,
  Cog,
  Timer,
  TrendingUp,
  MapPin,
  Menu,
  X,
  ArrowUpRight,
  Search
} from 'lucide-react'

const VehicleDetail: React.FC = () => {
  const { vehicleId } = useParams<{ vehicleId: string }>()
  const navigate = useNavigate()
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('power')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const vehicleData = {
    'lynk-co-900': {
      name: 'Lynk & Co 900',
      category: 'PREMIUM PHEV',
      tagline: 'Luxury Meets Sustainability',
      price: '¥429,800',
      originalPrice: '¥459,800',
      images: [
        '/lynk-co-900.jpg',
        '/lynk-co-900-interior.jpg',
        '/lynk-co-900-front.jpg',
        '/lynk-co-900-side.jpg'
      ],
      description: 'The Lynk & Co 900 PHEV represents the perfect blend of luxury, performance, and sustainability. With its elegant design, advanced technology, and powerful hybrid system, it offers an exceptional driving experience for those who demand the best in automotive excellence.',
      power: {
        engine: '2.0T PHEV',
        power: '431 PS',
        torque: '659 Nm',
        transmission: '8-speed automatic',
        topSpeed: '220 km/h',
        acceleration: '5.9s 0-100km/h',
        powerWeight: '185 PS/T',
        fuelEconomy: '1.7 L/100km',
        co2: '39 g/km'
      },
      exterior: {
        bodyKit: 'Premium Design Language',
        wheels: '21" Alloy Wheels',
        suspension: 'Adaptive Air Suspension',
        exhaust: 'Active Exhaust System',
        brakes: 'Performance Braking System',
        lighting: 'Advanced LED Matrix Headlights'
      },
      interior: {
        seats: 'Premium Leather Seats',
        steering: 'Leather-Wrapped Steering Wheel',
        pedals: 'Aluminum Pedals',
        trim: 'Wood & Metal Accents',
        gauges: '12.3" Digital Dashboard',
        audio: 'Harman Kardon Premium Audio'
      },
      features: [
        'Luxury six-seat configuration',
        'Advanced LED light group',
        'Intelligent luxury cockpit',
        'Premium leather interior',
        'Harman Kardon sound system',
        'Adaptive air suspension',
        'Intelligent four-wheel drive',
        'Advanced driver assistance systems',
        'Panoramic sunroof',
        'Wireless charging'
      ],
      availability: 'AVAILABLE',
      deliveryTime: '3-4 weeks',
      rating: 4.9,
      reviews: 245
    },
    'leopard-5': {
      name: 'BRABUS LEOPARD 5',
      category: 'PERFORMANCE SUV',
      tagline: 'UNLEASH THE BEAST',
      price: '¥298,000',
      originalPrice: '¥358,000',
      description: '基于BRABUS性能工程理念打造的顶级SUV改装方案，融合德国精密工艺与极致性能。',
      images: [
        '/豹5.jpg',
        '/豹5.jpg',
        '/豹5.jpg',
        '/豹5.jpg'
      ],
      power: {
        engine: 'BRABUS 3.0T V6 BITURBO',
        power: '450 HP / 331 kW',
        torque: '600 Nm / 442 lb-ft',
        transmission: '9G-TRONIC SPORT',
        topSpeed: '250 km/h',
        acceleration: '4.8s (0-100 km/h)',
        powerWeight: '4.2 kg/hp',
        fuelEconomy: '12.9 l/100km',
        co2: '291 g/km'
      },
      exterior: {
        bodyKit: 'BRABUS WIDESTAR宽体套件',
        wheels: 'BRABUS MONOBLOCK Z "PLATINUM EDITION" 22"',
        suspension: 'BRABUS sport suspension',
        exhaust: 'BRABUS sport exhaust system',
        brakes: 'BRABUS high-performance braking system',
        lighting: 'BRABUS LED lighting system'
      },
      interior: {
        seats: 'BRABUS leather/Microfiber upholstery',
        steering: 'BRABUS sport steering wheel',
        pedals: 'BRABUS stainless steel pedals',
        trim: 'Carbon fiber interior components',
        gauges: 'BRABUS instrument cluster',
        audio: 'BRABUS premium sound system'
      },
      features: [
        'BRABUS PowerXtra CGI engine tuning',
        'BRABUS WIDESTAR widebody kit',
        'BRABUS sport exhaust with valve control',
        'BRABUS lowered suspension',
        'BRABUS high-performance brake system',
        'BRABUS forged wheels',
        'BRABUS carbon fiber components',
        'BRABUS leather interior upgrade',
        'BRABUS stainless steel accessories',
        'BRABUS performance gauges'
      ],
      availability: 'AVAILABLE',
      deliveryTime: '4-6 weeks',
      rating: 5.0,
      reviews: 89
    },
    'jetour-traveler': {
      name: 'JETOUR TRAVELER',
      category: 'LUXURY SUV',
      tagline: 'EXPLORE WITHOUT LIMITS',
      price: '¥228,000',
      originalPrice: '¥268,000',
      description: '专为越野探险设计的豪华SUV，融合现代科技与强悍性能，带您征服每一寸土地。',
      images: [
        '/jetour-traveler-sunset.jpg',
        '/jetour-traveler-sunset.jpg',
        '/jetour-traveler-sunset.jpg',
        '/jetour-traveler-sunset.jpg'
      ],
      power: {
        engine: '2.0T TURBOCHARGED',
        power: '254 HP / 187 kW',
        torque: '390 Nm / 288 lb-ft',
        transmission: '7-SPEED DCT',
        topSpeed: '190 km/h',
        acceleration: '8.2s (0-100 km/h)',
        powerWeight: '6.8 kg/hp',
        fuelEconomy: '9.5 l/100km',
        co2: '220 g/km'
      },
      exterior: {
        bodyKit: 'Off-road body armor',
        wheels: '20-inch alloy wheels',
        suspension: 'Independent suspension system',
        exhaust: 'Stainless steel exhaust',
        brakes: 'Ventilated disc brakes',
        lighting: 'LED matrix headlights'
      },
      interior: {
        seats: 'Premium leather seats',
        steering: 'Multi-function steering wheel',
        pedals: 'Aluminum pedals',
        trim: 'Wood grain trim',
        gauges: 'Digital instrument cluster',
        audio: 'Premium audio system'
      },
      features: [
        'Advanced 4WD system',
        'Terrain response system',
        'Hill descent control',
        '360-degree camera',
        'Adaptive cruise control',
        'Lane keeping assist',
        'Blind spot monitoring',
        'Wireless charging',
        'Panoramic sunroof',
        'Heated & ventilated seats'
      ],
      availability: 'IN STOCK',
      deliveryTime: '2-3 weeks',
      rating: 4.7,
      reviews: 156
    },
    'avita-06': {
      name: 'AVITA 06',
      category: 'ELECTRIC SEDAN',
      tagline: 'FUTURE OF MOBILITY',
      price: '¥188,000',
      originalPrice: '¥218,000',
      description: 'A new generation pure electric sedan, integrating cutting-edge technology with elegant design to bring a brand new experience to urban commuting.',
      images: [
        '/avita-06.jpg',
        '/阿维塔06座椅.jpg',
        '/avita-06.jpg',
        '/avita-06.jpg'
      ],
      power: {
        engine: 'ELECTRIC MOTOR',
        power: '218 HP / 160 kW',
        torque: '320 Nm / 236 lb-ft',
        transmission: 'SINGLE-SPEED REDUCTION',
        topSpeed: '170 km/h',
        acceleration: '6.8s (0-100 km/h)',
        powerWeight: '5.5 kg/hp',
        fuelEconomy: '15.2 kWh/100km',
        co2: '0 g/km'
      },
      exterior: {
        bodyKit: 'Aerodynamic body kit',
        wheels: '18-inch aerodynamic wheels',
        suspension: 'MacPherson strut suspension',
        exhaust: 'N/A (Electric)',
        brakes: 'Regenerative braking system',
        lighting: 'LED lighting system'
      },
      interior: {
        seats: 'Eco-friendly materials',
        steering: 'Heated steering wheel',
        pedals: 'One-pedal driving',
        trim: 'Sustainable interior',
        gauges: '12.3-inch digital display',
        audio: 'Premium sound system'
      },
      features: [
        'Fast charging capability',
        'Battery thermal management',
        'Intelligent energy recovery',
        'Over-the-air updates',
        'Autonomous driving level 2',
        'Smart connectivity',
        'Wireless smartphone integration',
        'Advanced driver assistance',
        'Climate control system',
        'Ambient lighting'
      ],
      availability: 'AVAILABLE',
      deliveryTime: '3-4 weeks',
      rating: 4.8,
      reviews: 203
    },
    'deepal-s05': {
      name: 'DEEPAL S05',
      category: 'COMPACT SUV',
      tagline: 'URBAN EXPLORER',
      price: '¥158,000',
      originalPrice: '¥178,000',
      description: '专为城市生活设计的紧凑型SUV，灵活操控与智能科技的完美结合。',
      images: [
        '/shenlan-s05.jpg',
        '/shenlan-s05.jpg',
        '/shenlan-s05.jpg',
        '/shenlan-s05.jpg'
      ],
      power: {
        engine: '1.5L TURBO HYBRID',
        power: '178 HP / 131 kW',
        torque: '260 Nm / 192 lb-ft',
        transmission: 'E-CVT',
        topSpeed: '180 km/h',
        acceleration: '7.5s (0-100 km/h)',
        powerWeight: '6.2 kg/hp',
        fuelEconomy: '4.8 l/100km',
        co2: '110 g/km'
      },
      exterior: {
        bodyKit: 'Sporty body kit',
        wheels: '17-inch alloy wheels',
        suspension: 'McPherson strut',
        exhaust: 'Hidden exhaust system',
        brakes: 'Disc brakes with ABS',
        lighting: 'LED headlights and taillights'
      },
      interior: {
        seats: 'Fabric leather combination',
        steering: 'Sport steering wheel',
        pedals: 'Standard pedals',
        trim: 'Carbon fiber accents',
        gauges: 'Digital instrument panel',
        audio: '6-speaker audio system'
      },
      features: [
        'Hybrid powertrain',
        'Eco driving mode',
        'Sport driving mode',
        'Smart key system',
        'Push-button start',
        'Automatic climate control',
        'Rear parking sensors',
        'Bluetooth connectivity',
        'USB charging ports',
        'Cargo management system'
      ],
      availability: 'IN STOCK',
      deliveryTime: '1-2 weeks',
      rating: 4.6,
      reviews: 178
    },
    'tank-400': {
      name: 'TANK 400',
      category: 'OFF-ROAD SUV',
      tagline: 'CONQUER ANY TERRAIN',
      price: '¥268,000',
      originalPrice: '¥298,000',
      description: '硬派越野SUV，专为极限越野而生，配备专业级越野配置，无惧任何挑战。',
      images: [
        '/tank-400.jpg',
        '/tank-400.jpg',
        '/tank-400.jpg',
        '/tank-400.jpg'
      ],
      power: {
        engine: '2.0T TURBO DIESEL',
        power: '245 HP / 180 kW',
        torque: '480 Nm / 354 lb-ft',
        transmission: '8-SPEED AUTOMATIC',
        topSpeed: '175 km/h',
        acceleration: '9.5s (0-100 km/h)',
        powerWeight: '7.8 kg/hp',
        fuelEconomy: '11.2 l/100km',
        co2: '260 g/km'
      },
      exterior: {
        bodyKit: 'Heavy-duty off-road bumper',
        wheels: '18-inch off-road tires',
        suspension: 'Heavy-duty suspension',
        exhaust: 'Stainless steel exhaust',
        brakes: 'Heavy-duty brake system',
        lighting: 'Off-road LED lights'
      },
      interior: {
        seats: 'All-weather seats',
        steering: 'Off-road steering wheel',
        pedals: 'Heavy-duty pedals',
        trim: 'Rugged interior trim',
        gauges: 'Off-road instrument cluster',
        audio: 'Water-resistant audio system'
      },
      features: [
        'Professional 4WD system',
        'Differential locks',
        'Winch system',
        'Rock crawling mode',
        'Water fording capability',
        'Skid plates',
        'Tow hooks',
        'Off-road navigation',
        'Recovery points',
        'Heavy-duty roof rack'
      ],
      availability: 'LIMITED STOCK',
      deliveryTime: '4-5 weeks',
      rating: 4.9,
      reviews: 92
    },
    'leopard-8': {
      name: 'BRABUS LEOPARD 8',
      category: 'FLAGSHIP PERFORMANCE SUV',
      tagline: 'THE PINNACLE OF PERFORMANCE',
      price: '¥398,000',
      originalPrice: '¥468,000',
      description: 'BRABUS旗舰级改装方案，代表德国汽车改装工程的巅峰之作。',
      images: [
        '/豹8.jpg',
        '/豹8.jpg',
        '/豹8.jpg',
        '/豹8.jpg'
      ],
      power: {
        engine: 'BRABUS 3.0T V6 HYBRID',
        power: '550 HP / 405 kW',
        torque: '750 Nm / 553 lb-ft',
        transmission: '9G-TRONIC SPORT',
        topSpeed: '280 km/h',
        acceleration: '4.2s (0-100 km/h)',
        powerWeight: '3.8 kg/hp',
        fuelEconomy: '11.8 l/100km',
        co2: '268 g/km'
      },
      exterior: {
        bodyKit: 'BRABUS WIDESTAR MAX宽体套件',
        wheels: 'BRABUS MONOBLOCK F "FORGED" 23"',
        suspension: 'BRABUS ride control suspension',
        exhaust: 'BRABUS titanium sport exhaust',
        brakes: 'BRABUS ceramic braking system',
        lighting: 'BRABUS intelligent LED system'
      },
      interior: {
        seats: 'BRABUS exclusive leather/Alcantara',
        steering: 'BRABUS racing steering wheel',
        pedals: 'BRABUS forged aluminum pedals',
        trim: 'Forged carbon fiber interior',
        gauges: 'BRABUS performance display',
        audio: 'BRABUS signature sound system'
      },
      features: [
        'BRABUS Hybrid PowerXtra tuning',
        'BRABUS WIDESTAR MAX widebody',
        'BRABUS titanium exhaust system',
        'BRABUS ride control suspension',
        'BRABUS ceramic brake system',
        'BRABUS forged wheels',
        'BRABUS forged carbon fiber',
        'BRABUS exclusive interior',
        'BRABUS forged aluminum parts',
        'BRABUS performance telemetry'
      ],
      availability: 'LIMITED EDITION',
      deliveryTime: '8-10 weeks',
      rating: 5.0,
      reviews: 56
    },
    'jetour-t2': {
      name: 'BRABUS JETOUR T2',
      category: 'SPORTS SUV',
      tagline: 'ENTRY TO EXCELLENCE',
      price: '¥128,000',
      originalPrice: '¥158,000',
      description: 'BRABUS入门级改装方案，让每个人都能体验德国性能工程的魅力。',
      images: [
        '/捷途山海T2.jpg',
        '/捷途山海T2.jpg',
        '/捷途山海T2.jpg',
        '/捷途山海T2.jpg'
      ],
      power: {
        engine: 'BRABUS 2.0T TURBO',
        power: '280 HP / 206 kW',
        torque: '420 Nm / 310 lb-ft',
        transmission: '7DCT',
        topSpeed: '210 km/h',
        acceleration: '6.8s (0-100 km/h)',
        powerWeight: '5.2 kg/hp',
        fuelEconomy: '9.8 l/100km',
        co2: '225 g/km'
      },
      exterior: {
        bodyKit: 'BRABUS aerodynamics package',
        wheels: 'BRABUS MONOBLOCK HD 20"',
        suspension: 'BRABUS sport springs',
        exhaust: 'BRABUS sport exhaust',
        brakes: 'BRABUS performance brake pads',
        lighting: 'BRABUS LED headlights'
      },
      interior: {
        seats: 'BRABUS sport seats',
        steering: 'BRABUS sport steering wheel',
        pedals: 'BRABUS aluminum pedals',
        trim: 'Carbon fiber accents',
        gauges: 'BRABUS instrument cluster',
        audio: 'BRABUS sound system'
      },
      features: [
        'BRABUS engine optimization',
        'BRABUS aerodynamics package',
        'BRABUS sport exhaust system',
        'BRABUS sport suspension',
        'BRABUS brake upgrade',
        'BRABUS alloy wheels',
        'BRABUS carbon fiber details',
        'BRABUS sport interior',
        'BRABUS aluminum accessories',
        'BRABUS badging and logos'
      ],
      availability: 'IN STOCK',
      deliveryTime: '2-3 weeks',
      rating: 4.8,
      reviews: 156
    }
  }

  const vehicle = vehicleData[vehicleId as keyof typeof vehicleData] || vehicleData['leopard-5']

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: vehicle.name,
        text: vehicle.description,
        url: window.location.href
      })
    }
  }

  const handleContact = () => {
    navigate('/contact?vehicle=' + vehicleId)
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
        {/* 顶部导航 */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <button 
                  onClick={() => navigate('/catalog')}
                  className="flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  <ArrowLeft size={20} className="mr-2" />
                  BACK TO CATALOG
                </button>
              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                <a href="#" className="text-gray-700 hover:text-blue-600 transition duration-300">Home</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition duration-300">Models</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition duration-300">Features</a>
                <a href="#" className="text-gray-700 hover:text-blue-600 transition duration-300">About</a>
                <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition duration-300 flex items-center">
                  Contact Us <ArrowUpRight size={16} className="ml-2" />
                </button>
              </div>
              
              {/* Mobile menu button and favorite icon */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleShare}
                  className="p-2 text-gray-600 hover:text-black transition-colors"
                >
                  <Share2 size={20} />
                </button>
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-2 transition-colors ${isFavorite ? 'text-red-500' : 'text-gray-600 hover:text-red-500'} transition-all duration-300 transform hover:scale-110`}
                >
                  <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
                <button 
                  className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition duration-300"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
            
            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <div className="md:hidden bg-white border-t pt-2 pb-3 space-y-1">
                <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">Home</a>
                <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">Models</a>
                <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">Features</a>
                <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">About</a>
                <button className="block w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md flex items-center justify-center">
                  Contact Us <ArrowUpRight size={16} className="ml-2" />
                </button>
              </div>
            )}
          </div>
        </nav>

      {/* 主要内容 */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 产品标题区域 */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black">{vehicle.name}</h1>
          <div className="flex items-center justify-center mb-4">
            <div className="h-1 w-20 bg-blue-600 mr-4"></div>
            <p className="text-blue-600 text-xl font-bold tracking-wider uppercase">{vehicle.category}</p>
            <div className="h-1 w-20 bg-blue-600 ml-4"></div>
          </div>
          <p className="text-gray-600 text-lg mb-6 max-w-3xl mx-auto">{vehicle.tagline}</p>
          
          <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto">
            {vehicle.description}
          </p>
        </div>

        {/* 图片展示区域 */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-16">
          <div className="relative">
            <img
              src={vehicle.images[selectedImageIndex]}
              alt={vehicle.name}
              className="w-full h-[500px] object-cover"
            />
            {selectedImageIndex > 0 && (
              <button 
                onClick={() => setSelectedImageIndex(prev => Math.max(0, prev - 1))}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 p-3 rounded-full shadow-md transition-colors transform hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            {selectedImageIndex < vehicle.images.length - 1 && (
              <button 
                onClick={() => setSelectedImageIndex(prev => Math.min(vehicle.images.length - 1, prev + 1))}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 p-3 rounded-full shadow-md transition-colors transform hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            )}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {vehicle.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`h-3 rounded-full transition-all ${selectedImageIndex === index ? 'bg-blue-600 w-8' : 'bg-gray-300 w-3'} hover:bg-blue-500/80`}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 性能数据 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h3 className="text-2xl font-bold text-blue-600 mb-8 text-center">TECHNICAL SPECIFICATIONS</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-gray-500 uppercase text-sm mb-2">Maximum Power</h4>
              <p className="text-3xl font-bold text-black">{vehicle.power.power}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-gray-500 uppercase text-sm mb-2">Maximum Torque</h4>
              <p className="text-3xl font-bold text-black">{vehicle.power.torque}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Timer className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-gray-500 uppercase text-sm mb-2">Acceleration</h4>
              <p className="text-3xl font-bold text-black">{vehicle.power.acceleration}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Gauge className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-gray-500 uppercase text-sm mb-2">Top Speed</h4>
              <p className="text-3xl font-bold text-black">{vehicle.power.topSpeed}</p>
            </div>
          </div>

          {/* 价格和行动按钮 */}
          <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="text-gray-500 mb-1">Starting Price</div>
              <div className="text-4xl font-bold text-blue-600">{vehicle.price}</div>
              {vehicle.originalPrice && (
                <div className="text-gray-400 line-through">{vehicle.originalPrice}</div>
              )}
            </div>
            <div className="space-y-3 w-full md:w-auto">
              <button 
                onClick={handleContact}
                className="w-full md:w-auto bg-blue-600 text-white px-8 py-4 font-bold uppercase tracking-wider rounded hover:bg-blue-700 transition-colors flex items-center justify-center shadow-md hover:shadow-lg transform hover:translate-y-[-2px]"
              >
                <Phone size={20} className="mr-2" />
                Configure Now
              </button>
              <button className="w-full md:w-auto border border-blue-600 text-blue-600 px-8 py-4 font-bold uppercase tracking-wider rounded hover:bg-blue-50 transition-colors flex items-center justify-center transform hover:scale-105">
                <Mail size={20} className="mr-2" />
                Request Quote
              </button>
            </div>
          </div>
        </div>

        {/* 车辆特性介绍区域 */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Vehicle Highlights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 设计特点 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-6">
                <h3 className="text-xl font-bold">Premium Design</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.exterior.bodyKit}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.exterior.wheels}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.exterior.lighting}</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* 内饰特点 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-6">
                <h3 className="text-xl font-bold">Luxury Interior</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.interior.seats}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.interior.trim}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.interior.audio}</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* 性能系统 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-6">
                <h3 className="text-xl font-bold">Performance</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.power.engine}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.power.transmission}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.power.acceleration}</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* 底盘系统 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-blue-600 text-white p-6">
                <h3 className="text-xl font-bold">Chassis System</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.exterior.suspension}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.exterior.brakes}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{vehicle.exterior.exhaust}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 产品特性 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h3 className="text-2xl font-bold text-blue-600 mb-8 text-center">Key Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicle.features.map((feature, index) => (
              <div key={index} className="flex items-start bg-blue-50 rounded-lg p-4">
                <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 详细规格表格 */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8 mb-16">
          <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">Detailed Specifications</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 sm:py-4 px-4 sm:px-6 bg-gray-50 font-bold text-gray-600 uppercase text-sm">Specification</th>
                  <th className="py-3 sm:py-4 px-4 sm:px-6 bg-gray-50 font-bold text-gray-600 uppercase text-sm">Value</th>
                </tr>
              </thead>
              <tbody>
                {/* 动力系统 */}
                <tr className="border-b border-gray-200">
                  <td colSpan={2} className="py-2 sm:py-3 px-4 sm:px-6 bg-blue-50 font-bold text-blue-600">Engine & Drivetrain</td>
                </tr>
                {Object.entries(vehicle.power).map(([key, value]) => (
                  <tr key={key} className="border-b border-gray-200">
                    <td className="py-2 sm:py-3 px-4 sm:px-6 font-medium">
                      {key === 'engine' ? 'Engine' :
                       key === 'power' ? 'Maximum Power' :
                       key === 'torque' ? 'Maximum Torque' :
                       key === 'transmission' ? 'Transmission' :
                       key === 'topSpeed' ? 'Top Speed' :
                       key === 'acceleration' ? '0-100 km/h' :
                       key === 'powerWeight' ? 'Power/Weight Ratio' :
                       key === 'fuelEconomy' ? 'Fuel Economy' :
                       key === 'co2' ? 'CO2 Emissions' : key}
                    </td>
                    <td className="py-2 sm:py-3 px-4 sm:px-6 text-gray-700">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 联系我们 */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-10 text-white mb-8">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Experience Luxury?</h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Contact our specialists for personalized consultation and discover how the {vehicle.name} can transform your driving experience.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <Phone className="mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-2">CALL US</h4>
                <p className="text-blue-100">+86 400-888-8888</p>
              </div>
              <div className="text-center">
                <Mail className="mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-2">EMAIL US</h4>
                <p className="text-blue-100">info@sinogear-auto.com</p>
              </div>
              <div className="text-center">
                <MapPin className="mx-auto mb-3" size={32} />
                <h4 className="font-bold mb-2">SHOWROOM</h4>
                <p className="text-blue-100">Shanghai, Beijing, Guangzhou</p>
              </div>
            </div>
            <button 
              onClick={handleContact}
              className="bg-white text-blue-600 px-8 py-4 font-bold uppercase tracking-wider rounded hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
            >
              Contact Specialist
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VehicleDetail