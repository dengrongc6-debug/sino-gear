import { ChevronLeft, ChevronRight } from 'lucide-react'

interface BrandNewSupercarsProps {
  onNavigateToProduct: (productId: string) => void;
}

const BrandNewSupercars: React.FC<BrandNewSupercarsProps> = ({ onNavigateToProduct }) => {
  const supercars = [
    {
      name: "SinoGear PERFORMANCE 1000",
      image: "sinogear-rocket-gtc-deep-red-convertible-sports-car-luxury.jpg"
    },
    {
      name: "SinoGear TURBO 2000",
      image: "sinogear-rocket-gts-mean-green-supercar-dynamic-road-shot.jpg"
    },
    {
      name: "SinoGear SPORT 3000",
      subtitle: "Based on German Engine Technology Platform",
      image: "sinogear_1000_amg_gt_63_e_performance_black_supercar_mountain_road.jpg"
    },
    {
      name: "SinoGear EXCLUSIVE 4000",
      subtitle: "Based on Swiss Manufacturing Technology",
      image: "sinogear-800-deep-red-g-wagon-mercedes-amg-suv-driving.jpg"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-2">BRAND NEW SUPERCARS</h2>
        </div>
        
        {/* Carousel Container */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supercars.map((car, index) => (
              <div 
                key={index} 
                className="group cursor-pointer"
                onClick={() => {
                  // 根据车辆名称生成对应的产品ID
                  let productId = 'gt-black';
                  if (car.name.includes('PERFORMANCE')) productId = 'performance-1000';
                  if (car.name.includes('TURBO')) productId = 'turbo-2000';
                  if (car.name.includes('SPORT')) productId = 'sport-3000';
                  if (car.name.includes('EXCLUSIVE')) productId = 'exclusive-4000';
                  
                  // 使用传入的导航函数，避免页面刷新
                  onNavigateToProduct(productId);
                }}
              >
                <div className="mb-4 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-black uppercase leading-tight">
                    {car.name}
                  </h3>
                  {car.subtitle && (
                    <p className="text-sm text-gray-600">{car.subtitle}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {/* 响应式导航按钮 */}
          <button className="hidden md:block absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-black text-white p-2 hover:bg-gray-800 transition-colors rounded-full shadow-lg">
            <ChevronLeft size={24} />
          </button>
          <button className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-black text-white p-2 hover:bg-gray-800 transition-colors rounded-full shadow-lg">
            <ChevronRight size={24} />
          </button>
          
          {/* 显示"查看详情"按钮在移动设备上 */}
          {supercars.map((car, index) => (
            <div 
              key={`btn-${index}`}
              className="md:hidden absolute bottom-2 right-2 bg-black text-white text-sm px-4 py-2 rounded-full shadow-lg"
              onClick={() => {
                let productId = 'gt-black';
                if (car.name.includes('PERFORMANCE')) productId = 'performance-1000';
                if (car.name.includes('TURBO')) productId = 'turbo-2000';
                if (car.name.includes('SPORT')) productId = 'sport-3000';
                if (car.name.includes('EXCLUSIVE')) productId = 'exclusive-4000';
                onNavigateToProduct(productId);
              }}
              style={{ transform: `translateX(${(index - 2) * 100}%)`, opacity: 0 }}
            >
              查看详情
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrandNewSupercars
