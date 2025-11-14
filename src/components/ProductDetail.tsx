import { useState, useEffect } from 'react';
import { Menu, Globe, User, ShoppingBag, ChevronLeft, ChevronRight, Phone, Mail, MapPin, Share2, Heart, Download } from 'lucide-react';

// BRABUS Product Data based on the reference website
const mockProducts = [
  {
    id: '202508171403310487',
    name: 'BRABUS 900 ROCKET EDITION',
    category: 'Performance Vehicles',
    price: 'Inquire Price',
    description: 'The BRABUS 900 ROCKET EDITION represents the ultimate in performance and luxury. Based on the Mercedes-AMG GT 63 S 4MATIC+, this limited-edition supercar features a BRABUS-tuned 6.0L V8 biturbo engine delivering up to 900 hp, making it one of the most powerful sedans in the world. With exclusive design elements, masterfully crafted interior, and exceptional driving dynamics, the 900 ROCKET EDITION stands as a testament to BRABUS\' commitment to excellence.',
    features: [
      '900 hp / 662 kW power output',
      '1,250 Nm maximum torque',
      '0-100 km/h in 2.8 seconds',
      'Top speed of 330 km/h',
      'BRABUS ROCKET carbon aerodynamic kit',
      'BRABUS ROCKET 21-inch forged wheels',
      'BRABUS MASTERPIECE interior',
      'BRABUS RIDE CONTROL performance suspension'
    ],
    installationOptions: [
      {
        id: 'factory',
        title: 'BRABUS Factory Installation',
        description: 'This item will be installed at BRABUS [Bottrop plant]. After completing your order, you will be contacted by a BRABUS customer advisor to arrange an appointment for the installation of your item.'
      },
      {
        id: 'dealer',
        title: 'BRABUS Dealer Installation',
        description: 'This item will be installed by a BRABUS dealer. You will be contacted by the BRABUS dealer after the order has been completed in order to arrange an appointment for the installation of your item. The installation costs will be invoiced separately by the BRABUS dealer after prior consultation with you.'
      },
      {
        id: 'delivery',
        title: 'Direct Home Delivery',
        description: 'This item will be sent directly to your home. Please note: The assembly and, if necessary, painting of the item must be carried out by a suitable specialist workshop. If necessary, the guidelines according to the TÜV certificate must be observed. Depending on the article, TÜV approval and registration in the vehicle registration certificate may be necessary.'
      }
    ],
    serviceInfo: [
      'Professional installation by trained technicians',
      'Comprehensive warranty coverage',
      '24/7 customer support',
      'Genuine BRABUS parts and accessories'
    ],
    images: [
      '/brabus_leather_key_cover_black_red_stitch_luxury.jpg_3e',
      '/brabus_marine_axopar_fort_lauderdale_boat_show_exhibition.jpg_a3',
      '/sinogear_export_lineup_2025.png'
    ],
    specifications: {
      'Engine': '6.0L V8 Biturbo',
      'Displacement': '5,912 cc',
      'Maximum Power': '900 hp / 662 kW at 6,200 rpm',
      'Maximum Torque': '1,250 Nm at 2,900 rpm',
      'Transmission': '9G-TRONIC automatic',
      'Drive System': '4MATIC+ all-wheel drive',
      'Acceleration 0-100 km/h': '2.8 seconds',
      'Top Speed': '330 km/h',
      'Fuel Consumption (combined)': '12.5 l/100 km',
      'CO2 Emissions': '284 g/km',
      'Length': '5,055 mm',
      'Width': '1,950 mm',
      'Height': '1,405 mm',
      'Wheelbase': '2,950 mm'
    }
  },
  {
    id: '202508171403310488',
    name: 'BRABUS G V12 900',
    category: 'Off-Road Vehicles',
    price: 'Inquire Price',
    description: 'The BRABUS G V12 900 is the epitome of off-road luxury and performance. Based on the legendary Mercedes-Benz G-Class, this limited-edition masterpiece features a BRABUS-enhanced 6.3L V12 biturbo engine delivering 900 hp and 1,500 Nm of torque. With its distinctive WIDESTAR wide-body kit, exclusive interior appointments, and advanced suspension technology, the G V12 900 offers unparalleled off-road capability combined with exceptional on-road performance.',
    features: [
      '900 hp / 662 kW power output',
      '1,500 Nm maximum torque',
      '0-100 km/h in 3.8 seconds',
      'Top speed of 280 km/h (electronically limited)',
      'BRABUS WIDESTAR wide-body kit',
      'BRABUS Ride Control suspension system',
      'BRABUS carbon ceramic braking system',
      'BRABUS MASTERPIECE interior'
    ],
    installationOptions: [
      {
        id: 'factory',
        title: 'BRABUS Factory Installation',
        description: 'This item will be installed at BRABUS [Bottrop plant]. After completing your order, you will be contacted by a BRABUS customer advisor to arrange an appointment for the installation of your item.'
      },
      {
        id: 'dealer',
        title: 'BRABUS Dealer Installation',
        description: 'This item will be installed by a BRABUS dealer. You will be contacted by the BRABUS dealer after the order has been completed in order to arrange an appointment for the installation of your item. The installation costs will be invoiced separately by the BRABUS dealer after prior consultation with you.'
      },
      {
        id: 'delivery',
        title: 'Direct Home Delivery',
        description: 'This item will be sent directly to your home. Please note: The assembly and, if necessary, painting of the item must be carried out by a suitable specialist workshop. If necessary, the guidelines according to the TÜV certificate must be observed. Depending on the article, TÜV approval and registration in the vehicle registration certificate may be necessary.'
      }
    ],
    serviceInfo: [
      'Professional installation by trained technicians',
      'Comprehensive warranty coverage',
      '24/7 customer support',
      'Genuine BRABUS parts and accessories'
    ],
    images: [
      '/brabus_marine_axopar_fort_lauderdale_boat_show_exhibition.jpg_a3',
      '/sinogear_export_lineup_2025.png',
      '/brabus_leather_key_cover_black_red_stitch_luxury.jpg_3e'
    ],
    specifications: {
      'Engine': '6.3L V12 Biturbo',
      'Displacement': '6,233 cc',
      'Maximum Power': '900 hp / 662 kW at 5,500 rpm',
      'Maximum Torque': '1,500 Nm at 2,500 rpm',
      'Transmission': '9G-TRONIC automatic',
      'Drive System': 'Full-time 4-wheel drive',
      'Acceleration 0-100 km/h': '3.8 seconds',
      'Top Speed': '280 km/h (electronically limited)',
      'Fuel Consumption (combined)': '18.1 l/100 km',
      'CO2 Emissions': '410 g/km',
      'Length': '5,327 mm',
      'Width': '2,187 mm',
      'Height': '2,045 mm',
      'Wheelbase': '3,428 mm'
    }
  },
  {
    id: '202508171403310489',
    name: 'BRABUS 800 SUPERLEGENDA',
    category: 'Performance Vehicles',
    price: 'Inquire Price',
    description: 'The BRABUS 800 SUPERLEGENDA is a masterpiece of engineering and design. Based on the Mercedes-AMG S 63 E PERFORMANCE, this exclusive sedan combines exceptional performance with unparalleled luxury. Featuring a BRABUS-enhanced hybrid powertrain delivering up to 800 hp, the SUPERLEGENDA offers breathtaking acceleration while maintaining the comfort and refinement expected from a premium luxury sedan. With its distinctive design elements and bespoke interior, this limited-edition model sets new standards in the high-performance luxury segment.',
    features: [
      '800 hp / 588 kW system output',
      '1,400 Nm system torque',
      '0-100 km/h in 3.2 seconds',
      'Top speed of 315 km/h',
      'BRABUS aerodynamic enhancement kit',
      'BRABUS 22-inch Monoblock wheels',
      'BRABUS fine leather interior',
      'BRABUS performance hybrid optimization'
    ],
    installationOptions: [
      {
        id: 'factory',
        title: 'BRABUS Factory Installation',
        description: 'This item will be installed at BRABUS [Bottrop plant]. After completing your order, you will be contacted by a BRABUS customer advisor to arrange an appointment for the installation of your item.'
      },
      {
        id: 'dealer',
        title: 'BRABUS Dealer Installation',
        description: 'This item will be installed by a BRABUS dealer. You will be contacted by the BRABUS dealer after the order has been completed in order to arrange an appointment for the installation of your item. The installation costs will be invoiced separately by the BRABUS dealer after prior consultation with you.'
      },
      {
        id: 'delivery',
        title: 'Direct Home Delivery',
        description: 'This item will be sent directly to your home. Please note: The assembly and, if necessary, painting of the item must be carried out by a suitable specialist workshop. If necessary, the guidelines according to the TÜV certificate must be observed. Depending on the article, TÜV approval and registration in the vehicle registration certificate may be necessary.'
      }
    ],
    serviceInfo: [
      'Professional installation by trained technicians',
      'Comprehensive warranty coverage',
      '24/7 customer support',
      'Genuine BRABUS parts and accessories'
    ],
    images: [
      '/sinogear_export_lineup_2025.png',
      '/brabus_leather_key_cover_black_red_stitch_luxury.jpg_3e',
      '/brabus_marine_axopar_fort_lauderdale_boat_show_exhibition.jpg_a3'
    ],
    specifications: {
      'Engine': '4.0L V8 Biturbo + Electric Motor',
      'Displacement': '3,982 cc',
      'Maximum Power': '800 hp / 588 kW',
      'Maximum Torque': '1,400 Nm',
      'Transmission': '9G-TRONIC automatic',
      'Drive System': '4MATIC+ all-wheel drive',
      'Acceleration 0-100 km/h': '3.2 seconds',
      'Top Speed': '315 km/h',
      'Electric Range': '33 km (WLTP)',
      'Length': '5,320 mm',
      'Width': '1,921 mm',
      'Height': '1,503 mm',
      'Wheelbase': '3,216 mm'
    }
  }
];

interface ProductDetailProps {
  navigateToProduct?: (productId: string) => void;
}

const ProductDetail = ({ navigateToProduct }: ProductDetailProps) => {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedInstallationOption, setSelectedInstallationOption] = useState(0);
  const [selectedTab, setSelectedTab] = useState('description');
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  // Extract product ID from URL path
  const getProductIdFromUrl = () => {
    const pathParts = window.location.pathname.split('/');
    return pathParts[pathParts.length - 1] || '202508171403310487'; // Default to reference product
  };

  // Load product data based on URL
  useEffect(() => {
    const loadProductData = () => {
      const productId = getProductIdFromUrl();
      
      // Simulate API request
      setTimeout(() => {
        const foundProduct = mockProducts.find(item => item.id === productId) || mockProducts[0];
        setProduct(foundProduct);
        setActiveImageIndex(0);
        setSelectedInstallationOption(0);
        setLoading(false);
      }, 500);
    };

    loadProductData();

    // Handle browser navigation
    const handlePopState = () => {
      setLoading(true);
      loadProductData();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handle image navigation
  const handlePrevImage = () => {
    setActiveImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1));
    setIsImageZoomed(false);
  };

  const handleNextImage = () => {
    setActiveImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1));
    setIsImageZoomed(false);
  };

  // Handle image click for zoom
  const handleImageClick = () => {
    setIsImageZoomed(!isImageZoomed);
  };

  // Handle thumbnail click
  const handleThumbnailClick = (index: number) => {
    setActiveImageIndex(index);
    setIsImageZoomed(false);
  };

  // Handle installation option selection
  const handleInstallationOptionSelect = (index: number) => {
    setSelectedInstallationOption(index);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black">
        <div className="relative w-16 h-16 mb-8">
          <div className="absolute inset-0 rounded-full border-t-2 border-white/80 animate-spin"></div>
          <div className="absolute inset-0 rounded-full border-t-2 border-white/20"></div>
        </div>
        <div className="text-white text-2xl font-bold tracking-widest uppercase">
          BRABUS
        </div>
        <div className="text-white/60 text-sm mt-4 tracking-wider">
          LOADING
        </div>
      </div>
    );
  }

  // Product not found state
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-3xl font-extrabold tracking-[0.1em]">
          PRODUCT NOT FOUND
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* BRABUS Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-[64px]">
            {/* Left: Menu */}
            <button 
              className="p-2 text-white hover:bg-gray-900 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Main Menu"
            >
              <Menu size={24} />
            </button>
            
            {/* Center: Logo */}
            <div className="flex-1 flex justify-center">
              <h1 className="text-white text-2xl font-extrabold tracking-[0.1em]">
                BRABUS
              </h1>
            </div>
            
            {/* Right: Icons */}
            <div className="flex items-center space-x-6">
              <button 
                className="p-2 text-white hover:bg-gray-900 rounded-full transition-all duration-300"
                aria-label="Language"
              >
                <Globe size={20} />
              </button>
              <button 
                className="p-2 text-white hover:bg-gray-900 rounded-full transition-all duration-300"
                aria-label="Account"
              >
                <User size={20} />
              </button>
              <button 
                className="p-2 text-white hover:bg-gray-900 rounded-full transition-all duration-300"
                aria-label="Shopping Bag"
              >
                <ShoppingBag size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24">
        {/* Back Button */}
        <div className="container mx-auto px-6">
          <a 
            href="#" 
            className="inline-flex items-center text-white hover:text-gray-300 transition-colors duration-300 font-medium"
            onClick={(e) => {
              e.preventDefault();
              window.history.back();
            }}
          >
            <ChevronLeft size={20} className="mr-2" />
            BACK TO OVERVIEW
          </a>
        </div>

        {/* Product Header */}
        <div className="container mx-auto px-6 py-8 border-b border-gray-800">
          <span className="inline-block text-gray-400 text-sm uppercase tracking-wider mb-3">
            {product.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {product.name}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <span className="text-xl text-gray-400 mb-4 md:mb-0">
              PROFESSIONAL CUSTOMIZATION
            </span>
            <span className="text-2xl font-bold text-white">
              {product.price}
            </span>
          </div>
        </div>

        {/* Product Content Grid */}
        <div className="container mx-auto px-6 pt-16 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Left Column: Images */}
            <div className="lg:col-span-2">
              {/* Main Image */}
              <div className="relative w-full bg-gray-950 border border-gray-800 overflow-hidden mb-4 aspect-video">
                {/* Previous Image Button */}
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-70 text-white p-3 rounded-full hover:bg-opacity-90 transition-all z-10 focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Previous Image"
                >
                  <ChevronLeft size={24} />
                </button>
                
                {/* Main Product Image */}
                <img 
                  src={product.images[activeImageIndex]} 
                  alt={`${product.name} - Image ${activeImageIndex + 1}`}
                  className={`w-full h-full object-contain transition-all duration-700 ${isImageZoomed ? 'scale-125' : 'scale-100'}`}
                  onClick={handleImageClick}
                />
                
                {/* Next Image Button */}
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-70 text-white p-3 rounded-full hover:bg-opacity-90 transition-all z-10 focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Next Image"
                >
                  <ChevronRight size={24} />
                </button>
                
                {/* Image Counter */}
                <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white text-sm px-3 py-1 rounded">
                  {activeImageIndex + 1} / {product.images.length}
                </div>
                
                {/* Zoom Indicator (Desktop Only) */}
                <div className="hidden md:block absolute bottom-4 left-4 bg-black bg-opacity-70 text-white text-sm px-3 py-1 rounded">
                  CLICK TO ZOOM
                </div>
              </div>
              
              {/* Thumbnail Navigation */}
              <div className="grid grid-cols-3 gap-6">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => handleThumbnailClick(index)}
                    className={`relative border overflow-hidden transition-all duration-300 cursor-pointer focus:outline-none
                      ${activeImageIndex === index 
                        ? 'border-white scale-105' 
                        : 'border-gray-700 hover:border-gray-500 hover:scale-105'}`}
                    aria-label={`View Image ${index + 1}`}
                  >
                    <img 
                      src={image} 
                      alt={`Thumbnail ${index + 1}`} 
                      className="w-full h-36 object-contain bg-gray-950"
                    />
                    {activeImageIndex === index && (
                      <div className="absolute inset-0 bg-white/5"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Right Column: Product Info and Actions */}
            <div className="lg:col-span-1">
              {/* Product Info Card */}
              <div className="bg-gray-950 border border-gray-800 p-8 mb-8">
                {/* Product ID and Share */}
                <div className="flex justify-between items-center mb-8">
                  <div className="text-gray-400 text-xs uppercase tracking-wider">
                    ARTICLE NO. {product.id}
                  </div>
                  <div className="flex space-x-4">
                    <button 
                      className="text-gray-400 hover:text-white transition-colors duration-300 focus:outline-none"
                      aria-label="Share Product"
                    >
                      <Share2 size={20} />
                    </button>
                    <button 
                      className="text-gray-400 hover:text-white transition-colors duration-300 focus:outline-none"
                      aria-label="Add to Favorites"
                    >
                      <Heart size={20} />
                    </button>
                  </div>
                </div>
                
                {/* Product Title */}
                <h2 className="text-2xl font-bold text-white mb-8 tracking-tight">
                  {product.name}
                </h2>
                
                {/* Price Section */}
                <div className="mb-8 pb-8 border-b border-gray-800">
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-3">
                    RECOMMENDED RETAIL PRICE
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">
                    {product.price}
                  </div>
                  <div className="text-gray-500 text-xs">
                    Excluding installation and VAT
                  </div>
                </div>
                
                {/* Installation Options */}
                <div className="mb-8">
                  <h3 className="text-white text-sm font-medium mb-5 uppercase tracking-wider">
                    INSTALLATION OPTIONS
                  </h3>
                  <div className="space-y-4">
                    {product.installationOptions.map((option: any, index: number) => (
                      <div
                        key={option.id}
                        className={`border p-5 cursor-pointer transition-all duration-300
                          ${selectedInstallationOption === index 
                            ? 'border-white bg-gray-900' 
                            : 'border-gray-700 hover:border-gray-600'}`}
                        onClick={() => handleInstallationOptionSelect(index)}
                      >
                        <div className="text-white font-medium mb-2">
                          {option.title}
                        </div>
                        <div className="text-gray-400 text-sm leading-relaxed">
                          {option.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="space-y-3 md:space-y-4">
                  <button 
                    className="w-full bg-white text-black py-4 font-bold transition-all duration-300 text-center flex items-center justify-center focus:outline-none hover:bg-white/90 active:bg-white/80 relative overflow-hidden"
                  >
                    <span className="relative z-10">INQUIRY</span>
                    <span className="absolute inset-0 bg-black opacity-0 hover:opacity-5 transition-opacity duration-300"></span>
                  </button>
                  <button 
                    className="w-full border border-white text-white py-4 font-bold transition-all duration-300 text-center flex items-center justify-center focus:outline-none hover:bg-white/10 active:bg-white/20 relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center">
                      <Phone className="mr-2" size={18} />
                      CONSULT ADVISOR
                    </span>
                    <span className="absolute inset-0 bg-white opacity-0 hover:opacity-5 transition-opacity duration-300"></span>
                  </button>
                  <button 
                    className="w-full border border-gray-700 text-gray-400 py-4 font-bold transition-all duration-300 text-center flex items-center justify-center focus:outline-none hover:border-gray-600 hover:text-white active:bg-white/10 relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center">
                      <Download className="mr-2" size={18} />
                      DOWNLOAD DATA SHEET
                    </span>
                    <span className="absolute inset-0 bg-white opacity-0 hover:opacity-5 transition-opacity duration-300"></span>
                  </button>
                </div>
              </div>
              
              {/* Contact Information */}
              <div className="bg-gray-950 border border-gray-800 p-6 md:p-8">
                <h3 className="text-xl font-semibold text-white mb-4 tracking-tight">
                  CONTACT US
                </h3>
                <p className="text-gray-400 mb-6 text-sm">
                  Our sales advisors are ready to provide professional consultation
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center">
                    <Phone className="text-white mr-3" size={20} />
                    <span className="text-gray-300">+49 2041 777 777</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-white mr-3" size={20} />
                    <span className="text-gray-300">info@brabus.com</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="text-white mr-3" size={20} />
                    <span className="text-gray-300">Bottrop, Germany</span>
                  </div>
                </div>
                
                <button 
                className="w-full bg-white text-black py-3 font-bold transition-all duration-300 text-center flex items-center justify-center focus:outline-none hover:bg-white/90 active:bg-white/80 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  <Phone className="mr-2" size={16} />
                  BOOK A TEST DRIVE
                </span>
                <span className="absolute inset-0 bg-black opacity-0 hover:opacity-5 transition-opacity duration-300"></span>
              </button>
              </div>
            </div>
          </div>
          
          {/* Product Details Tabs */}
          <div className="mt-16 border-t border-gray-800 pt-8">
            {/* Tab Navigation */}
            <div className="flex border-b border-gray-800 mb-8 flex-col md:flex-row overflow-x-auto md:overflow-visible">
            <button
              className={`py-4 px-6 font-medium transition-all duration-300 ${selectedTab === 'description' ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-gray-200 hover:border-b-2 hover:border-gray-500'} whitespace-nowrap`}
              onClick={() => setSelectedTab('description')}
            >
              DESCRIPTION
            </button>
            <button
              className={`py-4 px-6 font-medium transition-all duration-300 ${selectedTab === 'specifications' ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-gray-200 hover:border-b-2 hover:border-gray-500'} whitespace-nowrap`}
              onClick={() => setSelectedTab('specifications')}
            >
              TECHNICAL SPECIFICATIONS
            </button>
            <button
              className={`py-4 px-6 font-medium transition-all duration-300 ${selectedTab === 'features' ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-gray-200 hover:border-b-2 hover:border-gray-500'} whitespace-nowrap`}
              onClick={() => setSelectedTab('features')}
            >
              FEATURES
            </button>
            <button
              className={`py-4 px-6 font-medium transition-all duration-300 ${selectedTab === 'services' ? 'text-white border-b-2 border-white' : 'text-gray-400 hover:text-gray-200 hover:border-b-2 hover:border-gray-500'} whitespace-nowrap`}
              onClick={() => setSelectedTab('services')}
            >
              SERVICES & WARRANTY
            </button>
          </div>
            
            {/* Tab Content */}
            <div className="py-4">
              {/* Description Tab */}
              {selectedTab === 'description' && (
                <div className="space-y-6">
                  <div className="prose prose-invert max-w-none">
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                  
                  {/* Features Highlights */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                    {product.features.slice(0, 4).map((feature: string, index: number) => (
                      <div key={index} className="flex items-center bg-gray-900 p-4 border border-gray-800 rounded">
                        <div className="h-8 w-8 bg-white text-black rounded-full flex items-center justify-center font-bold mr-4">
                          {index + 1}
                        </div>
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Specifications Tab */}
              {selectedTab === 'specifications' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between pb-4 border-b border-gray-800">
                      <span className="text-gray-400">{key}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Features Tab */}
              {selectedTab === 'features' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {product.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-start">
                      <div className="h-6 w-6 rounded-full bg-white/10 flex items-center justify-center mr-4 mt-1">
                        <div className="h-2 w-2 rounded-full bg-white"></div>
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Service & Warranty Tab */}
              {selectedTab === 'services' && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      PROFESSIONAL SERVICE
                    </h3>
                    <p className="text-gray-400 mb-6">
                      BRABUS offers comprehensive service and support for all our products. Our team of highly trained technicians ensures that your BRABUS vehicle or component receives the best possible care.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {product.serviceInfo.map((item: string, index: number) => (
                        <div key={index} className="flex items-start">
                          <div className="h-6 w-6 rounded-full bg-white/10 flex items-center justify-center mr-4 mt-1">
                            <div className="h-2 w-2 rounded-full bg-white"></div>
                          </div>
                          <span className="text-gray-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-8 border-t border-gray-800">
                    <h3 className="text-xl font-semibold text-white mb-4">
                      WARRANTY INFORMATION
                    </h3>
                    <p className="text-gray-300">
                      All BRABUS products come with a comprehensive warranty. For complete warranty details, please contact your local BRABUS dealer or customer service representative.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Related Products */}
          <div className="mt-20 md:mt-24">
            <h2 className="text-3xl font-bold text-white mb-10 tracking-tight">
              RELATED PRODUCTS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {mockProducts.filter(p => p.id !== product.id).map((relatedProduct) => (
              <div 
                key={relatedProduct.id}
                className="bg-gray-900 border border-gray-800 transition-all duration-500 hover:border-white hover:shadow-lg hover:shadow-white/5 cursor-pointer group"
                onClick={() => navigateToProduct?.(relatedProduct.id)}
              >
                <div className="overflow-hidden">
                  <img 
                    src={relatedProduct.images[0]} 
                    alt={relatedProduct.name} 
                    className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 transition-all duration-300">
                  <div className="text-gray-400 text-sm uppercase tracking-wider mb-2 transition-colors duration-300 group-hover:text-gray-300">
                    {relatedProduct.category}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 transition-transform duration-300 group-hover:translate-x-1">
                    {relatedProduct.name}
                  </h3>
                  <div className="text-white font-medium">
                    {relatedProduct.price}
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 mt-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white text-xl font-bold tracking-wider mb-6 md:mb-0">
              BRABUS
            </div>
            <div className="text-gray-500 text-sm">
              © {new Date().getFullYear()} BRABUS GmbH. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductDetail;