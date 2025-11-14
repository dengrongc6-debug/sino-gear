import { useState } from 'react'

// 简化的产品数据接口
interface SimpleProduct {
  id: string
  name: string
  price: string
  description: string
  longDescription: string
  imageUrl: string
}

// Mock产品数据
const mockProduct: SimpleProduct = {
  id: '1',
  name: 'BRABUS 800 Adventure XLP',
  price: '¥ 3,980,000',
  description: 'BRABUS 800 Adventure XLP 是终极越野超级车，完美结合了无与伦比的越野能力和超跑级别的性能。',
  longDescription: 'BRABUS 800 Adventure XLP 是基于梅赛德斯-奔驰 G 级打造的终极越野利器，通过 BRABUS 精湛的工艺和工程技术，将这款经典越野车提升到了全新的高度。我们的专业团队确保每一辆 BRABUS 800 Adventure XLP 都符合最高的质量标准，为您提供无与伦比的驾驶体验和豪华感。BRABUS 的承诺是提供卓越的性能和无与伦比的品质，让您在任何冒险中都能尽情享受驾驶的乐趣。',
  imageUrl: '/sinogear_export_lineup_2025.png'
}

// 简化版ProductDetail组件
export const SimpleProductDetail = () => {
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'features' | 'service'>('description')
  const [installationOption, setInstallationOption] = useState('standard')
  const [isImageZoomed, setIsImageZoomed] = useState(false)
  
  // 处理购买按钮点击
  const handleBuyNow = () => {
    alert(`您已选择购买 ${mockProduct.name}，安装选项: ${installationOption}`)
  }
  
  // 处理添加到购物车
  const handleAddToCart = () => {
    alert(`${mockProduct.name} 已添加到购物车`)
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 简化的导航栏 */}
      <nav className="bg-white shadow-sm p-4">
        <div className="container mx-auto flex justify-between items-center">
          <a href="/" className="text-xl font-bold text-blue-600 hover:text-blue-800 transition-colors">
            <h1>SinoGear</h1>
          </a>
          <div className="text-sm">产品详情页测试</div>
        </div>
      </nav>
      
      {/* 主要内容 */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 产品图片区域 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-sm">
            <div 
              className={`relative cursor-pointer ${isImageZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
              onClick={() => setIsImageZoomed(!isImageZoomed)}
            >
              <img 
                src={mockProduct.imageUrl} 
                alt={mockProduct.name} 
                className={`w-full h-auto transition-transform duration-300 ${isImageZoomed ? 'scale-110' : 'scale-100'}`}
              />
              {isImageZoomed && (
                <button 
                  className="absolute top-2 right-2 bg-white bg-opacity-80 rounded-full p-1"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsImageZoomed(false)
                  }}
                >
                  ×
                </button>
              )}
            </div>
          </div>
          
          {/* 产品信息区域 */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold mb-2">{mockProduct.name}</h2>
            <div className="text-2xl font-bold text-red-500 mb-6">{mockProduct.price}</div>
            
            {/* 安装选项 */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">安装选项</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={installationOption}
                onChange={(e) => setInstallationOption(e.target.value)}
              >
                <option value="standard">标准安装</option>
                <option value="professional">专业安装</option>
                <option value="custom">定制安装</option>
              </select>
            </div>
            
            {/* 操作按钮 */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 transition-colors"
                onClick={handleBuyNow}
              >
                立即购买
              </button>
              <button 
                className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-md font-medium hover:bg-gray-50 transition-colors"
                onClick={handleAddToCart}
              >
                添加到购物车
              </button>
            </div>
            
            {/* 产品描述 */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">产品简介</h3>
              <p className="text-gray-700 leading-relaxed">{mockProduct.description}</p>
            </div>
            
            {/* 联系信息 */}
            <div>
              <h3 className="text-lg font-semibold mb-2">联系我们</h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <div className="font-medium">电话</div>
                  <div>400-888-8888</div>
                </div>
                <div>
                  <div className="font-medium">邮箱</div>
                  <div>contact@sinogear.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 详细信息标签页 */}
        <div className="mt-8 bg-white rounded-lg shadow-sm">
          {/* 标签导航 */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              <button 
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'description' ? 'text-blue-600 border-blue-600' : 'text-gray-500 hover:text-gray-700 border-transparent'}`}
                onClick={() => setActiveTab('description')}
              >
                产品描述
              </button>
              <button 
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'specs' ? 'text-blue-600 border-blue-600' : 'text-gray-500 hover:text-gray-700 border-transparent'}`}
                onClick={() => setActiveTab('specs')}
              >
                规格参数
              </button>
              <button 
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'features' ? 'text-blue-600 border-blue-600' : 'text-gray-500 hover:text-gray-700 border-transparent'}`}
                onClick={() => setActiveTab('features')}
              >
                产品特性
              </button>
              <button 
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'service' ? 'text-blue-600 border-blue-600' : 'text-gray-500 hover:text-gray-700 border-transparent'}`}
                onClick={() => setActiveTab('service')}
              >
                服务与保修
              </button>
            </nav>
          </div>
          
          {/* 标签内容 */}
          <div className="p-6">
            {activeTab === 'description' && (
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">{mockProduct.longDescription}</p>
                <p>我们提供专业的安装和售后服务，确保您的产品使用无忧。</p>
              </div>
            )}
            
            {activeTab === 'specs' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-gray-700">
                    <div className="text-gray-500 text-sm">发动机类型</div>
                    <div className="font-medium">V8 双涡轮增压</div>
                  </div>
                  <div className="text-gray-700">
                    <div className="text-gray-500 text-sm">最大功率</div>
                    <div className="font-medium">800 马力</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-gray-700">
                    <div className="text-gray-500 text-sm">最大扭矩</div>
                    <div className="font-medium">1000 Nm</div>
                  </div>
                  <div className="text-gray-700">
                    <div className="text-gray-500 text-sm">传动系统</div>
                    <div className="font-medium">9速自动变速箱</div>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'features' && (
              <div className="space-y-2">
                <div className="flex items-start">
                  <div className="h-5 w-5 text-blue-600 mr-2 mt-0.5">✓</div>
                  <div className="text-gray-700">增强型越野悬挂系统</div>
                </div>
                <div className="flex items-start">
                  <div className="h-5 w-5 text-blue-600 mr-2 mt-0.5">✓</div>
                  <div className="text-gray-700">专业级差速锁系统</div>
                </div>
                <div className="flex items-start">
                  <div className="h-5 w-5 text-blue-600 mr-2 mt-0.5">✓</div>
                  <div className="text-gray-700">BRABUS 高性能排气系统</div>
                </div>
                <div className="flex items-start">
                  <div className="h-5 w-5 text-blue-600 mr-2 mt-0.5">✓</div>
                  <div className="text-gray-700">22英寸轻量化合金轮毂</div>
                </div>
                <div className="flex items-start">
                  <div className="h-5 w-5 text-blue-600 mr-2 mt-0.5">✓</div>
                  <div className="text-gray-700">定制真皮内饰</div>
                </div>
              </div>
            )}
            
            {activeTab === 'service' && (
              <div className="text-gray-700 leading-relaxed">
                <p className="mb-4">我们提供全面的售后服务和保修政策，确保您的投资得到最大保障。</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>3年或10万公里整车保修</li>
                  <li>专业技术团队24小时技术支持</li>
                  <li>全国范围内的服务网络</li>
                  <li>定期维护和检查服务</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* 简化的页脚 */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="text-sm text-gray-400">
            © 2025 SinoGear 精密工程解决方案 | 电话: 400-888-8888
          </div>
        </div>
      </footer>
    </div>
  )
}

export default SimpleProductDetail