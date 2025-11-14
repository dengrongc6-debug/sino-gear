import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Phone, Mail, MapPin, ArrowRight, Download, Share2, Heart, ShoppingBag, ZoomIn, Play, Pause, X } from 'lucide-react';

// 定义Sino Gear产品数据模型
interface VehicleSpecification {
  [key: string]: string;
}

interface VehicleProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  features: string[];
  specifications: VehicleSpecification;
  images: string[];
  models: {
    id: string;
    name: string;
    year: string;
  }[];
}

// 模拟Sino Gear产品数据
const mockProducts: VehicleProduct[] = [
  {
    id: 'tank-400',
    name: '坦克 400',
    category: '中大型硬派SUV',
    price: '32.8万元起',
    description: '坦克400是一款中大型硬派SUV，融合了现代设计与传统越野精神。搭载2.0T高功率发动机，匹配9AT变速箱，配备全时四驱系统和智能越野辅助功能，为您提供卓越的越野性能和舒适的驾乘体验。',
    features: [
      '2.0T高功率发动机，最大功率180kW',
      '9AT变速箱，换挡平顺，动力响应迅速',
      '全时四驱系统，提供卓越的越野能力',
      '智能越野辅助系统，支持多种路况模式',
      '豪华内饰，配备NAPPA真皮座椅',
      '12.3英寸中控大屏，支持智能互联功能'
    ],
    specifications: {
      '发动机': '2.0T 涡轮增压',
      '最大功率': '180kW / 245马力',
      '最大扭矩': '380N·m',
      '变速箱': '9速自动变速箱',
      '驱动方式': '全时四驱',
      '车身尺寸': '4920×1960×1905mm',
      '轴距': '2850mm',
      '油箱容量': '80L',
      '最大爬坡度': '80%',
      '涉水深度': '800mm',
      '百公里加速': '9.5秒',
      '综合油耗': '9.8L/100km'
    },
    images: [
      '/tank-400.jpg',
      '/tank-700-视频.mp4',
      '/sinogear_export_lineup_2025.png'
    ],
    models: [
      { id: 'tank-400-pro', name: '坦克400 PRO', year: '2024' },
      { id: 'tank-400-hybrid', name: '坦克400 Hi4-T', year: '2024' },
      { id: 'tank-400-city', name: '坦克400 城市版', year: '2024' }
    ]
  },
  {
    id: 'jetour-traveler',
    name: '捷途旅行者',
    category: '中大型硬派SUV',
    price: '16.99万元起',
    description: '捷途旅行者是一款兼具城市通勤与越野能力的中大型SUV，采用全新硬派设计语言，搭载鲲鹏动力1.6T/2.0T发动机，匹配7DCT/8AT变速箱，提供多种驾驶模式选择，满足不同路况需求。',
    features: [
      '鲲鹏动力2.0T发动机，最大功率187kW',
      '8AT变速箱，换挡平顺，动力充沛',
      '智能四驱系统，5种驾驶模式',
      '博格华纳第六代智能四驱系统',
      '15.6英寸中控大屏，雄狮智云系统',
      'L2.5级智能驾驶辅助系统'
    ],
    specifications: {
      '发动机': '2.0T 涡轮增压',
      '最大功率': '187kW / 254马力',
      '最大扭矩': '390N·m',
      '变速箱': '8速自动变速箱',
      '驱动方式': '智能四驱',
      '车身尺寸': '4782×2006×1880mm',
      '轴距': '2800mm',
      '油箱容量': '70L',
      '最小离地间隙': '220mm',
      '接近角': '28°',
      '离去角': '30°',
      '百公里加速': '8.9秒',
      '综合油耗': '9.5L/100km'
    },
    images: [
      '/jetour-traveler-sunset.jpg',
      '/捷途山海T2.jpg',
      '/sinogear_export_lineup_2025.png'
    ],
    models: [
      { id: 'jetour-traveler-20t', name: '捷途旅行者 2.0T', year: '2024' },
      { id: 'jetour-traveler-16t', name: '捷途旅行者 1.6T', year: '2024' },
      { id: 'jetour-traveler-offroad', name: '捷途旅行者 越野版', year: '2024' }
    ]
  },
  {
    id: 'shenlan-s05',
    name: '深蓝 S05',
    category: '中型电动轿车',
    price: '17.99万元起',
    description: '深蓝S05是一款面向年轻用户的中型电动轿车，采用纯电驱动系统，搭载高性能电机和先进电池技术，提供卓越的续航里程和智能驾驶辅助功能，同时拥有前卫的外观设计和科技感十足的内饰。',
    features: [
      '高性能永磁同步电机，最大功率190kW',
      '79.97kWh三元锂电池，CLTC续航620km',
      '零百加速最快6.7秒，最高时速180km/h',
      '智能座舱系统，15.6英寸中控旋转屏',
      'L2级智能驾驶辅助系统',
      'V2L对外放电功能，支持3.3kW输出'
    ],
    specifications: {
      '驱动形式': '后置后驱',
      '电机功率': '190kW / 258马力',
      '电机扭矩': '320N·m',
      '电池容量': '79.97kWh',
      'CLTC续航里程': '620km',
      '快充时间(30%-80%)': '30分钟',
      '车身尺寸': '4820×1890×1480mm',
      '轴距': '2900mm',
      '整备质量': '1900kg',
      '百公里加速': '6.7秒',
      '最高时速': '180km/h',
      '能耗': '13.2kWh/100km'
    },
    images: [
      '/shenlan-s05.jpg',
      '/深蓝S05.jpg',
      '/sinogear_export_lineup_2025.png'
    ],
    models: [
      { id: 'shenlan-s05-620', name: '深蓝S05 620km', year: '2024' },
      { id: 'shenlan-s05-520', name: '深蓝S05 520km', year: '2024' },
      { id: 'shenlan-s05-performance', name: '深蓝S05 性能版', year: '2024' }
    ]
  },
  {
    id: 'avita-06',
    name: '阿维塔 06',
    category: '中大型豪华纯电轿跑SUV',
    price: '30.99万元起',
    description: '阿维塔06是由华为、长安和宁德时代联合打造的中大型豪华纯电轿跑SUV，采用HI华为全栈智能汽车解决方案，搭载鸿蒙智能座舱和高阶智能驾驶辅助系统，提供卓越的智能体验和性能表现。',
    features: [
      '华为DriveONE四电机系统，最大功率425kW',
      '宁德时代三元锂电池，CLTC续航680km',
      '零百加速最快3.8秒，最高时速200km/h',
      '华为鸿蒙智能座舱，27英寸4K中控大屏',
      '华为HI全栈智能驾驶辅助系统',
      '智能交互功能，支持多模态交互'
    ],
    specifications: {
      '驱动形式': '双电机四驱',
      '电机总功率': '425kW / 578马力',
      '电机总扭矩': '650N·m',
      '电池容量': '116kWh',
      'CLTC续航里程': '680km',
      '快充时间(10%-80%)': '20分钟',
      '车身尺寸': '4880×1970×1601mm',
      '轴距': '2975mm',
      '整备质量': '2300kg',
      '百公里加速': '3.8秒',
      '最高时速': '200km/h',
      '能耗': '16.8kWh/100km'
    },
    images: [
      '/avita-06.jpg',
      '/阿维塔06.mp4',
      '/sinogear_export_lineup_2025.png'
    ],
    models: [
      { id: 'avita-06-longrange', name: '阿维塔06 长续航版', year: '2024' },
      { id: 'avita-06-performance', name: '阿维塔06 性能版', year: '2024' },
      { id: 'avita-06-premium', name: '阿维塔06 奢享版', year: '2024' }
    ]
  }
];

interface SinoGearProductDetailProps {
  navigateToProduct?: (productId: string) => void;
}

const SinoGearProductDetail = ({ navigateToProduct }: SinoGearProductDetailProps) => {
  const [product, setProduct] = useState<VehicleProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [selectedModelId, setSelectedModelId] = useState<string>('');
  const [showContactForm, setShowContactForm] = useState(false);
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    vehicleType: ''
  });
  
  // 表单状态
  const [formStatus, setFormStatus] = useState({
    isSubmitting: false,
    error: '',
    success: ''
  });

  // 从URL路径中提取产品ID
  const getProductIdFromUrl = () => {
    const pathParts = window.location.pathname.split('/');
    return pathParts[pathParts.length - 1] || 'tank-400'; // 默认为坦克400
  };

  // 加载产品数据
  const loadProductData = () => {
    setLoading(true);
    const productId = getProductIdFromUrl();
    
    // 模拟API请求延迟
    setTimeout(() => {
      const foundProduct = mockProducts.find(item => item.id === productId) || mockProducts[0];
      setProduct(foundProduct);
      setSelectedModelId(foundProduct.models[0]?.id || '');
      setActiveImageIndex(0);
      setLoading(false);
    }, 300);
  };

  // 处理车型选择
  const handleModelSelect = (modelId: string) => {
    setSelectedModelId(modelId);
  };

  // 处理车型按钮点击，实现页面跳转
  const handleModelButtonClick = (productId: string) => {
    if (navigateToProduct) {
      navigateToProduct(productId);
    } else {
      window.history.pushState({}, '', `/product/${productId}`);
      loadProductData();
    }
  };

  // 处理图片导航
  const handlePrevImage = () => {
    if (!product) return;
    setActiveImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (!product) return;
    setActiveImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  // 打开图片查看器模态框
  const handleOpenImageModal = (index: number) => {
    setModalImageIndex(index);
    setIsImageModalOpen(true);
  };

  // 关闭图片查看器模态框
  const handleCloseImageModal = () => {
    setIsImageModalOpen(false);
    setIsVideoPlaying(false);
  };

  // 处理模态框图片导航
  const handleModalPrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product) return;
    setModalImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1));
    setIsVideoPlaying(false);
  };

  const handleModalNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product) return;
    setModalImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1));
    setIsVideoPlaying(false);
  };

  // 处理视频播放/暂停
  const handleVideoPlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVideoPlaying(!isVideoPlaying);
  };

  // 表单验证
  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    // 姓名验证
    if (!contactInfo.name.trim()) {
      errors.name = '请输入姓名';
    }
    
    // 电话验证 - 简单的中国手机号验证
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!contactInfo.phone.trim()) {
      errors.phone = '请输入电话号码';
    } else if (!phoneRegex.test(contactInfo.phone.trim())) {
      errors.phone = '请输入有效的手机号码';
    }
    
    // 邮箱验证
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactInfo.email.trim()) {
      errors.email = '请输入电子邮箱';
    } else if (!emailRegex.test(contactInfo.email.trim())) {
      errors.email = '请输入有效的电子邮箱';
    }
    
    // 留言验证
    if (contactInfo.message.trim().length > 500) {
      errors.message = '留言内容不能超过500个字符';
    }
    
    return errors;
  };
  
  // 清除消息
  const clearMessage = () => {
    setFormStatus(prev => ({
      ...prev,
      error: '',
      success: ''
    }));
  };

  // 处理联系表单提交
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 清除之前的状态
    setFormStatus({
      isSubmitting: false,
      error: '',
      success: ''
    });
    
    // 验证表单
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      // 显示第一个错误
      setFormStatus({
        isSubmitting: false,
        error: Object.values(validationErrors)[0],
        success: ''
      });
      return;
    }
    
    // 设置提交状态
    setFormStatus(prev => ({ ...prev, isSubmitting: true }));
    
    // 模拟表单提交
    setTimeout(() => {
      setFormStatus({
        isSubmitting: false,
        error: '',
        success: '感谢您的咨询！我们的销售顾问将尽快与您联系。'
      });
      
      setIsContactSubmitted(true);
      // 重置表单
      setContactInfo({ name: '', phone: '', email: '', message: '', vehicleType: '' });
      // 5秒后关闭提交成功提示
      setTimeout(() => {
        setIsContactSubmitted(false);
        setShowContactForm(false);
        setFormStatus({
          isSubmitting: false,
          error: '',
          success: ''
        });
      }, 5000);
    }, 1000);
  };

  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactInfo(prev => ({ ...prev, [name]: value }));
    
    // 清除错误信息
    if (formStatus.error) {
      setFormStatus(prev => ({ ...prev, error: '' }));
    }
  };

  // 初始加载和URL变化时重新加载产品
  useEffect(() => {
    loadProductData();

    // 监听浏览器后退/前进按钮事件
    const handlePopState = () => {
      loadProductData();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-2xl font-bold text-gray-800">加载中...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-2xl font-bold text-gray-800">产品未找到</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* 品牌标志 */}
            <div className="flex items-center">
              <a href="/" className="text-xl font-bold text-gray-900">SINO GEAR</a>
            </div>
            
            {/* 导航菜单 - 仅在桌面显示 */}
            <nav className="hidden md:flex space-x-8">
              <a href="/" className="text-gray-600 hover:text-gray-900 font-medium">首页</a>
              <a href="/" className="text-gray-600 hover:text-gray-900 font-medium">产品中心</a>
              <a href="/" className="text-gray-600 hover:text-gray-900 font-medium">关于我们</a>
              <a href="/" className="text-gray-600 hover:text-gray-900 font-medium">新闻资讯</a>
              <a href="/" className="text-gray-600 hover:text-gray-900 font-medium">联系我们</a>
            </nav>
            
            {/* 右侧操作按钮 */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">
                <Heart size={20} />
              </button>
              <button className="text-gray-600 hover:text-gray-900">
                <ShoppingBag size={20} />
              </button>
              {/* 移动端菜单按钮 */}
              <button className="md:hidden text-gray-600 hover:text-gray-900">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 返回按钮 */}
      <div className="container mx-auto px-4 py-4">
        <a 
          href="/" 
          className="inline-flex items-center text-gray-600 hover:text-gray-900 font-medium"
          onClick={(e) => {
            e.preventDefault();
            window.history.back();
          }}
        >
          <ChevronLeft size={18} className="mr-2" />
          返回产品列表
        </a>
      </div>

      {/* 产品详情主体内容 */}
      <main className="container mx-auto px-4 pb-16">
        {/* 产品名称和型号选择 */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-lg text-gray-600 mb-4">{product.category}</p>
          
          {/* 车型选择 - 横向滚动卡片 */}
          <div className="relative">
            <div className="overflow-x-auto hide-scrollbar space-x-4 pb-2">
              {product.models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => handleModelSelect(model.id)}
                  className={`whitespace-nowrap px-5 py-3 border ${selectedModelId === model.id ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-700'} rounded-md font-medium transition-all hover:border-blue-400`}
                >
                  {model.name} {model.year}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 产品价格 */}
        <div className="bg-gray-50 p-4 rounded-lg mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-gray-600 mb-1">建议零售价</p>
              <p className="text-3xl font-bold text-gray-900">{product.price}</p>
            </div>
            <div className="mt-4 md:mt-0 flex space-x-4">
              <button 
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
                onClick={() => setShowContactForm(true)}
              >
                立即询价
              </button>
              <button className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-100 transition-colors">
                了解更多
              </button>
            </div>
          </div>
        </div>

        {/* 产品图片展示区 */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
          {/* 左侧缩略图导航 */}
          <div className="hidden md:block md:col-span-1 space-y-3">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveImageIndex(index);
                  handleOpenImageModal(index);
                }}
                className={`aspect-[3/4] overflow-hidden border ${activeImageIndex === index ? 'border-blue-600' : 'border-gray-200'} rounded-md transition-all hover:border-blue-400 hover:shadow-md cursor-pointer`}
              >
                {image.endsWith('.mp4') ? (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <span className="absolute bottom-2 right-2 text-xs bg-black/60 text-white px-1.5 py-0.5 rounded">视频</span>
                  </div>
                ) : (
                  <img 
                    src={image} 
                    alt={`${product.name} - 图片 ${index + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                )}
              </button>
            ))}
          </div>
          
          {/* 右侧主图片展示 */}
          <div className="md:col-span-4 aspect-video md:aspect-[4/3] bg-gray-50 rounded-lg overflow-hidden relative cursor-pointer" onClick={() => handleOpenImageModal(activeImageIndex)}>
            {/* 图片导航箭头 */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors z-10"
              aria-label="上一张图片"
            >
              <ChevronLeft size={20} />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors z-10"
              aria-label="下一张图片"
            >
              <ChevronRight size={20} />
            </button>
            
            {/* 主图片 */}
            {product.images[activeImageIndex].endsWith('.mp4') ? (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center relative">
                <button 
                  className="w-20 h-20 bg-blue-600/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleVideoPlayPause(e);
                  }}
                >
                  {isVideoPlaying ? (
                    <Pause size={32} className="text-white ml-1" />
                  ) : (
                    <Play size={32} className="text-white ml-2" />
                  )}
                </button>
                <p className="absolute bottom-4 text-gray-600 font-medium">{product.name} 视频展示</p>
                <div className="absolute inset-0 bg-black/10 flex items-end p-4">
                  <div className="w-full bg-gray-300 rounded-full h-1.5">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <img 
                  src={product.images[activeImageIndex]} 
                  alt={`${product.name} - 主图片`} 
                  className="w-full h-full object-contain transition-transform duration-500"
                />
                <button 
                  className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1.5 rounded-md text-sm font-medium flex items-center hover:bg-black/70 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenImageModal(activeImageIndex);
                  }}
                >
                  <ZoomIn size={16} className="mr-1.5" />
                  放大查看
                </button>
              </>
            )}
            
            {/* 图片导航指示器 - 仅在移动端显示 */}
            <div className="md:hidden absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {product.images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full ${activeImageIndex === index ? 'bg-blue-600' : 'bg-gray-300'}`}
                  aria-label={`查看图片 ${index + 1}`}
                />
              ))}
            </div>
            
            {/* 图片操作按钮 */}
            <div className="absolute top-4 right-4 flex space-x-2">
              <button className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:bg-white transition-colors" onClick={(e) => e.stopPropagation()}>
                <Download size={16} />
              </button>
              <button className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:bg-white transition-colors" onClick={(e) => e.stopPropagation()}>
                <Share2 size={16} />
              </button>
              <button className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:bg-white transition-colors" onClick={(e) => e.stopPropagation()}>
                <Heart size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* 产品详情标签页 */}
        <div className="mb-12">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              <button className="px-1 py-4 text-sm font-medium border-b-2 border-blue-600 text-blue-600">产品介绍</button>
              <button className="px-1 py-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300">技术规格</button>
              <button className="px-1 py-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300">媒体中心</button>
              <button className="px-1 py-4 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300">常见问题</button>
            </nav>
          </div>
          
          {/* 产品介绍内容 */}
          <div className="py-8">
            <div className="prose prose-gray max-w-none">
              <h2 className="text-2xl font-bold mb-4">产品简介</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
              
              <h2 className="text-2xl font-bold mb-4">核心特点</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {product.features.map((feature, index) => (
                  <div key={index} className="bg-white border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start">
                      <div className="bg-blue-100 p-1.5 rounded-full mr-3 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <h2 className="text-2xl font-bold mb-4">技术参数</h2>
              <div className="bg-white rounded-lg border border-gray-100 overflow-hidden mb-8">
                <table className="w-full text-left">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 border-t border-gray-100 font-medium text-gray-600 w-1/2">{key}</td>
                        <td className="px-6 py-4 border-t border-gray-100 text-gray-900">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <h2 className="text-2xl font-bold mb-4">安装说明</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <p className="text-gray-700 mb-4">为确保产品安装正确并保持最佳性能，请按照以下步骤进行安装：</p>
                
                <ol className="space-y-4 mb-6">
                  <li className="flex">
                    <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 font-bold">1</div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">准备工作</h4>
                      <p className="text-gray-700">确保车辆处于熄火状态，拉紧手刹，并在平坦地面上操作。准备好所需工具：扳手、螺丝刀等。</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 font-bold">2</div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">安装产品组件</h4>
                      <p className="text-gray-700">按照产品说明书中的图示，逐步安装各个组件。确保所有螺丝和固定件都已正确拧紧。</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 font-bold">3</div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">连接电路（如适用）</h4>
                      <p className="text-gray-700">如果产品需要电路连接，请确保断开车辆电源后再进行操作，避免短路或损坏电气系统。</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0 font-bold">4</div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">测试与调整</h4>
                      <p className="text-gray-700">安装完成后，启动车辆进行测试，检查产品功能是否正常工作，如有必要进行适当调整。</p>
                    </div>
                  </li>
                </ol>
                
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-yellow-700">
                        注意：如果您不熟悉车辆维修和安装工作，建议请专业技术人员进行安装，以确保安全和正确性。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 车型选择与跳转部分 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">相关车型</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockProducts.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={item.images[0]} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{item.category}</p>
                  <p className="font-medium text-gray-900 mb-4">{item.price}</p>
                  <button 
                    onClick={() => handleModelButtonClick(item.id)}
                    className="w-full py-2 border border-blue-600 text-blue-600 font-medium rounded hover:bg-blue-50 transition-colors"
                  >
                    查看详情
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 联系我们部分 */}
        <div className="bg-gray-50 p-8 rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-4">联系我们</h2>
              <p className="text-gray-600 mb-6">如果您对我们的产品有任何疑问或需要更多信息，请随时联系我们的销售顾问。</p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-md mr-4">
                    <Phone size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">电话咨询</p>
                    <p className="text-gray-600">400-888-8888</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-md mr-4">
                    <Mail size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">电子邮件</p>
                    <p className="text-gray-600">info@sinogear.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-md mr-4">
                    <MapPin size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">公司地址</p>
                    <p className="text-gray-600">上海市浦东新区世纪大道1号</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold mb-4">立即咨询</h2>
              <p className="text-gray-600 mb-6">填写以下表单，我们的销售顾问将尽快与您联系。</p>
              
              <div className="bg-white p-6 rounded-lg shadow-sm">
                {/* 状态消息 */}
                {formStatus.error && (
                  <div className="bg-red-50 text-red-700 p-4 rounded-md mb-4 flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <span>{formStatus.error}</span>
                    <button 
                      onClick={clearMessage}
                      className="ml-auto text-red-500 hover:text-red-700"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
                
                {formStatus.success && (
                  <div className="bg-green-50 text-green-700 p-4 rounded-md mb-4 flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{formStatus.success}</span>
                    <button 
                      onClick={clearMessage}
                      className="ml-auto text-green-500 hover:text-green-700"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
                
                <form onSubmit={handleContactSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">姓名 <span className="text-red-500">*</span></label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        value={contactInfo.name} 
                        onChange={handleInputChange}
                        placeholder="请输入您的姓名"
                        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-all ${formStatus.error.includes('姓名') ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">电话 <span className="text-red-500">*</span></label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        value={contactInfo.phone} 
                        onChange={handleInputChange}
                        placeholder="请输入手机号码"
                        className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-all ${formStatus.error.includes('电话') ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'}`}
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">电子邮箱 <span className="text-red-500">*</span></label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={contactInfo.email} 
                      onChange={handleInputChange}
                      placeholder="请输入您的邮箱地址"
                      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-all ${formStatus.error.includes('邮箱') ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'}`}
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="vehicleType" className="block text-sm font-medium text-gray-700 mb-1">意向车型</label>
                    <input 
                      type="text" 
                      id="vehicleType" 
                      name="vehicleType" 
                      value={contactInfo.vehicleType || (product ? product.name : '')}
                      onChange={handleInputChange}
                      placeholder="请输入意向车型"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-1">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700">留言内容</label>
                      <span className="text-xs text-gray-500">{contactInfo.message.length}/500</span>
                    </div>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4}
                      value={contactInfo.message} 
                      onChange={handleInputChange}
                      placeholder="请输入您的咨询内容，我们会尽快回复..."
                      className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 transition-all ${formStatus.error.includes('留言') ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'}`}
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={formStatus.isSubmitting}
                    className={`px-6 py-3 font-medium rounded-md transition-all flex items-center justify-center w-full sm:w-auto ${formStatus.isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    {formStatus.isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        提交中...
                      </>
                    ) : (
                      <>
                        提交咨询 <ArrowRight size={18} className="ml-2" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">SINO GEAR</h3>
              <p className="text-gray-400 mb-4">专业的汽车出口服务商，为全球客户提供高品质的中国汽车产品。</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2">
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">首页</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">产品中心</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">关于我们</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">新闻资讯</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">联系我们</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">热门品牌</h4>
              <ul className="space-y-2">
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">坦克</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">捷途</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">深蓝</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">阿维塔</a></li>
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">比亚迪</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">联系方式</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <MapPin size={18} className="text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400">上海市浦东新区世纪大道1号</span>
                </li>
                <li className="flex items-center">
                  <Phone size={18} className="text-gray-400 mr-2 flex-shrink-0" />
                  <span className="text-gray-400">400-888-8888</span>
                </li>
                <li className="flex items-center">
                  <Mail size={18} className="text-gray-400 mr-2 flex-shrink-0" />
                  <span className="text-gray-400">info@sinogear.com</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Sino Gear. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* 图片查看器模态框 */}
      {isImageModalOpen && product && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4" onClick={handleCloseImageModal}>
          <button 
            className="absolute top-6 right-6 text-white hover:text-gray-300 z-10"
            onClick={(e) => {
              e.stopPropagation();
              handleCloseImageModal();
            }}
          >
            <X size={32} />
          </button>
          
          {/* 左侧导航箭头 */}
          <button 
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={handleModalPrevImage}
          >
            <ChevronLeft size={24} />
          </button>
          
          {/* 图片或视频容器 */}
          <div className="relative max-w-5xl max-h-[80vh] flex items-center justify-center">
            {product.images[modalImageIndex].endsWith('.mp4') ? (
              <div className="relative">
                <div className="aspect-video w-full max-w-3xl bg-gray-900 rounded overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <button 
                      className="w-24 h-24 bg-blue-600/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors z-10"
                      onClick={handleVideoPlayPause}
                    >
                      {isVideoPlaying ? (
                        <Pause size={40} className="text-white ml-1" />
                      ) : (
                        <Play size={40} className="text-white ml-3" />
                      )}
                    </button>
                    <p className="absolute bottom-4 left-4 text-white font-medium bg-black/50 px-3 py-1 rounded">
                      {product.name} - 视频展示
                    </p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                    <div className="flex justify-between text-white text-sm">
                      <span>1:23</span>
                      <span>4:56</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <img 
                src={product.images[modalImageIndex]} 
                alt={`${product.name} - 高清图片`} 
                className="max-w-full max-h-[80vh] object-contain" 
              />
            )}
            
            {/* 图片计数 */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
              {modalImageIndex + 1} / {product.images.length}
            </div>
          </div>
          
          {/* 右侧导航箭头 */}
          <button 
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={handleModalNextImage}
          >
            <ChevronRight size={24} />
          </button>
          
          {/* 底部缩略图导航 - 仅在桌面显示 */}
          <div className="hidden md:block absolute bottom-4 left-0 right-0">
            <div className="flex justify-center space-x-2 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setModalImageIndex(index);
                    setIsVideoPlaying(false);
                  }}
                  className={`w-16 h-16 rounded-md overflow-hidden border-2 ${modalImageIndex === index ? 'border-blue-500' : 'border-transparent opacity-70 hover:opacity-100'} transition-all`}
                >
                  {image.endsWith('.mp4') ? (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>
                  ) : (
                    <img 
                      src={image} 
                      alt={`缩略图 ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 联系表单模态框 */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">立即询价</h2>
                <button 
                  onClick={() => setShowContactForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              
              {isContactSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">提交成功！</h3>
                  <p className="text-gray-600 mb-6">我们的销售顾问将在24小时内与您联系。</p>
                  <button 
                    onClick={() => {
                      setShowContactForm(false);
                      setIsContactSubmitted(false);
                    }}
                    className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
                  >
                    关闭
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="modal-name" className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                      <input 
                        type="text" 
                        id="modal-name" 
                        name="name" 
                        value={contactInfo.name} 
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="modal-phone" className="block text-sm font-medium text-gray-700 mb-1">电话</label>
                      <input 
                        type="tel" 
                        id="modal-phone" 
                        name="phone" 
                        value={contactInfo.phone} 
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="modal-email" className="block text-sm font-medium text-gray-700 mb-1">电子邮箱</label>
                    <input 
                      type="email" 
                      id="modal-email" 
                      name="email" 
                      value={contactInfo.email} 
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="modal-product" className="block text-sm font-medium text-gray-700 mb-1">意向车型</label>
                    <input 
                      type="text" 
                      id="modal-product" 
                      value={product.name}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900"
                    />
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="modal-message" className="block text-sm font-medium text-gray-700 mb-1">留言内容</label>
                    <textarea 
                      id="modal-message" 
                      name="message" 
                      rows={4}
                      value={contactInfo.message} 
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    ></textarea>
                  </div>
                  
                  <div className="flex justify-end space-x-4">
                    <button 
                      type="button" 
                      onClick={() => setShowContactForm(false)}
                      className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50 transition-colors"
                    >
                      取消
                    </button>
                    <button 
                      type="submit" 
                      className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
                    >
                      提交询价
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SinoGearProductDetail;