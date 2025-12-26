import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Mock News Data - 混合英文和中文新闻
const mockNewsData = [
  {
    id: '1',
    title: 'SinoGear Adds Toyota bZ4X and Geely Coolray to Export Lineup',
    date: 'August 2025',
    image: '/sinogear_export_lineup_2025.png',
    content: `
      <p className="text-lg leading-relaxed mb-8">SinoGear continues to enrich its product portfolio by introducing two new export-ready models: <strong>Toyota bZ4X</strong>, Toyota's flagship electric SUV, and <strong>Geely Coolray</strong>, a global bestseller in the compact crossover segment.</p>
      
      <p className="text-lg leading-relaxed mb-8">The Toyota bZ4X features <strong>cutting-edge e-TNGA platform technology</strong>, offering <strong>excellent driving range and safety performance</strong>, while the Geely Coolray stands out for its <strong>turbocharged engine</strong> and <strong>smart connectivity system</strong>—ideal for both individual buyers and regional fleet distributors.</p>
      
      <div className="my-10">
        <img src="/geely Coolray.jpg" alt="Geely Coolray" className="w-full h-auto rounded-xl shadow-lg" />
      </div>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">Enhanced Product Diversity</h2>
      <p className="text-lg leading-relaxed mb-8">With these new additions, SinoGear now provides a more diversified lineup across multiple categories—<strong>EVs</strong>, <strong>hybrid SUVs</strong>, and <strong>traditional fuel vehicles</strong>—meeting the needs of different markets from <strong>the Middle East</strong> to <strong>South America</strong>.</p>
      
      <div className="my-10">
        <img src="/BZ4X.jpg" alt="Toyota bZ4X" className="w-full h-auto rounded-xl shadow-lg" />
      </div>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">Comprehensive Export Services</h2>
      <p className="text-lg leading-relaxed mb-8">Dealers can access <strong>full specifications</strong>, <strong>stock availability</strong>, and <strong>quotation options</strong> via SinoGear's <strong>one-stop export service</strong>, which includes <strong>sourcing</strong>, <strong>inspection</strong>, and <strong>logistics coordination</strong>.</p>
      
      <div className="mt-12">
        <p className="text-sm text-gray-600 italic">For more information about our export services or to inquire about specific models, please contact our dedicated export team.</p>
      </div>
    `
  },
  {
    id: 'tank-700-launch',
    title: '坦克700 Hi4-T震撼发布，开启豪华越野新纪元',
    date: '2024年3月15日',
    readTime: '5分钟',
    author: 'SinoGear编辑部',
    category: '新车发布',
    image: '/api/placeholder/800/400',
    content: `
      <div className="mb-10">
        <img src="/tank-700.jpg" alt="坦克700 Hi4-T" className="w-full h-auto rounded-xl shadow-xl object-cover" style="max-height: 500px; object-position: center;" />
      </div>
      
      <p className="text-lg leading-relaxed mb-8">坦克700 Hi4-T今日正式发布，作为中国豪华越野品牌的又一力作，这款车以其卓越的性能和豪华配置，重新定义了豪华越野SUV的标准。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">强劲动力系统</h2>
      <p className="text-lg leading-relaxed mb-8">动力系统方面，坦克700 Hi4-T搭载了3.0T V6插电混动系统，综合功率达到385kW，峰值扭矩800N·m。配合9速手自一体变速箱，0-100km/h加速仅需5.6秒，展现了强劲的动力性能。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">卓越越野能力</h2>
      <p className="text-lg leading-relaxed mb-8">在越野能力方面，坦克700 Hi4-T配备了智能四驱系统、三把差速锁以及空气悬架，最大涉水深度达到900mm，最大爬坡度100%，能够应对各种复杂路况。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">豪华内饰配置</h2>
      <p className="text-lg leading-relaxed mb-8">内饰方面，坦克700 Hi4-T采用了豪华材质和精致工艺，配备了12.3英寸全液晶仪表盘、14.6英寸中控屏幕以及HUD抬头显示系统，营造出了科技感十足的驾驶环境。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">全面安全保障</h2>
      <p className="text-lg leading-relaxed mb-8">安全配置方面，车辆配备了L2+级别智能驾驶辅助系统，包括自适应巡航、车道保持、自动紧急制动等功能，为驾乘者提供全方位的安全保障。</p>
    `,
    tags: ['坦克700', 'Hi4-T', '豪华越野', '插电混动']
  },
  {
    id: 'leopard-5-premiere',
    title: 'LEOPARD 5全球首发，定义豪华SUV新标杆',
    date: '2024年3月10日',
    readTime: '4分钟',
    author: 'SinoGear编辑部',
    category: '新车发布',
    image: '/api/placeholder/800/400',
    content: `
      <div className="mb-10">
        <img src="/leopard-5.jpg" alt="LEOPARD 5" className="w-full h-auto rounded-xl shadow-xl object-cover" style="max-height: 500px; object-position: center;" />
      </div>
      
      <p className="text-lg leading-relaxed mb-8">LEOPARD 5今日全球首发，作为SinoGear品牌旗下的豪华SUV车型，LEOPARD 5以其独特的设计理念和卓越的性能表现，为豪华SUV市场树立了新的标杆。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">外观设计</h2>
      <p className="text-lg leading-relaxed mb-8">外观设计上，LEOPARD 5采用了家族式设计语言，前脸配备了大尺寸进气格栅和犀利的LED大灯组，车身线条流畅有力，展现出强烈的运动感和豪华感。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">动力性能</h2>
      <p className="text-lg leading-relaxed mb-8">动力系统方面，LEOPARD 5搭载了2.0T涡轮增压发动机，最大功率185kW，峰值扭矩378N·m。配合8速手自一体变速箱和智能四驱系统，既保证了动力性能，又兼顾了燃油经济性。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">豪华内饰</h2>
      <p className="text-lg leading-relaxed mb-8">内饰方面，LEOPARD 5采用了高品质的真皮材质和实木装饰，配备了12.3英寸全液晶仪表盘、15.6英寸中控屏幕以及全景天窗，营造出了豪华舒适的驾乘环境。</p>
      
      <h2 className="text-3xl font-extrabold mt-10 mb-8 text-black">智能科技</h2>
      <p className="text-lg leading-relaxed mb-8">智能科技方面，车辆配备了最新的智能互联系统，支持语音控制、手机互联、OTA升级等功能，同时还配备了L2级别智能驾驶辅助系统，为驾乘者提供便捷安全的驾驶体验。</p>
    `,
    tags: ['LEOPARD 5', '豪华SUV', '全球首发', '智能科技']
  },
  {
    id: '4',
    title: "SINO GEAR AT SHANGHAI AUTOMOTIVE TECHNOLOGY SHOW 2025",
    date: "22.09.2025",
    image: "autoexport_automotive_technology_show_car_service.jpg",
    content: `
      <p>SinoGear participated in the <strong>prestigious Shanghai Automotive Technology Show 2025</strong>.</p>
      <p>The event brought together the <strong>brightest minds</strong> in the automotive industry to share <strong>ideas</strong> and showcase <strong>innovations</strong>.</p>
      <h3 className="text-2xl font-extrabold mt-8 mb-6 text-black">Technology Showcase</h3>
      <p>We presented our <strong>advanced tracking systems</strong> that allow customers to monitor their vehicle shipments <strong>in real-time</strong>. Our <strong>digital platform</strong> provides <strong>detailed information</strong> about the location, condition, and estimated delivery time of each vehicle.</p>
      <p>Visitors were impressed by our <strong>AI-powered logistics solutions</strong>, which optimize shipping routes and reduce delivery times while minimizing environmental impact.</p>
      <h3 className="text-2xl font-extrabold mt-8 mb-6 text-black">Industry Recognition</h3>
      <p>We were honored to receive the <strong>Technology Innovation Award</strong> for our <strong>groundbreaking work</strong> in automotive logistics. This recognition further solidifies our position as an <strong>industry leader</strong> and <strong>innovator</strong>.</p>
      <p>We are grateful for the opportunity to connect with industry professionals and look forward to implementing new ideas and technologies to further enhance our services.</p>
    `
  },
  {
    id: '5',
    title: "BYD Song PLUS DM-i Review: The Hybrid SUV That Balances Power and Efficiency",
    date: "November 2025",
    image: "/song-plus-dmi.jpg",
    content: `
      <div className="mb-10">
        <img src="/宋 plus dmi.jpg" alt="BYD Song PLUS DM-i" className="w-full h-auto rounded-xl shadow-xl object-cover" style="max-height: 500px; object-position: center;" />
      </div>
      
      <p className="text-lg leading-relaxed mb-8">The Song PLUS DM-i combines electric drive efficiency with traditional engine reliability. It uses BYD's 1.5L Atkinson-cycle engine paired with an EHS electric hybrid system, producing a total output of 173 kW.</p>
      
      <p className="text-lg leading-relaxed mb-8">Fuel consumption is impressively low—as little as 4.4 L/100 km under hybrid conditions. In EV mode, the vehicle can travel up to 110 km purely on electric power, ideal for city commutes.</p>
      
      <p className="text-lg leading-relaxed mb-8">The transition between electric and gasoline modes is smooth, with almost no noticeable vibration. The e-CVT gearbox ensures linear acceleration. Suspension tuning favors comfort, while still maintaining good stability at highway speeds.</p>
      
      <p className="text-lg leading-relaxed mb-8">Interior quality is a highlight: soft-touch panels, a panoramic sunroof, ventilated seats, and BYD's DiLink intelligent system enhance daily usability.</p>
    `
  },
];

const NewsDetail = () => {
  const { newsId } = useParams<{ newsId: string }>();
  const navigate = useNavigate();
  const [newsData, setNewsData] = useState({
    title: '',
    date: '',
    content: '',
    image: '',
    readTime: '',
    author: '',
    category: '',
    tags: [] as string[]
  });
  const [loading, setLoading] = useState(true);

  // Get news ID from URL and display corresponding content
  useEffect(() => {
    // Simulate API request delay
    setTimeout(() => {
      // Find news data by ID
      const foundNews = mockNewsData.find(item => item.id === newsId) || mockNewsData[0];
      setNewsData({
        ...foundNews,
        readTime: foundNews.readTime || '5分钟',
        author: foundNews.author || 'SinoGear编辑部',
        category: foundNews.category || '新闻',
        tags: foundNews.tags || []
      });
      setLoading(false);
    }, 500);
  }, [newsId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-2xl font-bold text-black">Loading...</div>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: newsData.title,
        text: newsData.content.replace(/<[^>]*>/g, '').substring(0, 100),
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('链接已复制到剪贴板');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-b from-gray-900 to-gray-800">
        {/* Top Image Banner */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/80 to-transparent">
          <div className="flex items-center justify-center h-full">
            <img
              src="/sinogear_export_lineup_2025.png"
              alt="Sino Gear Logo"
              className="h-16 w-auto object-contain"
            />
          </div>
        </div>
        
        {/* Back Button */}
        <div className="absolute top-8 left-8">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回
          </Button>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-8 left-8 right-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 text-white/80 text-sm mb-4">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs">
                {newsData.category}
              </span>
              <span>{newsData.date}</span>
              {newsData.readTime && (
                <>
                  <span>•</span>
                  <span>{newsData.readTime}</span>
                </>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {newsData.title}
            </h1>
            <div className="flex items-center justify-between">
              <p className="text-white/80">作者：{newsData.author}</p>
              <Button
                onClick={handleShare}
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Share2 className="w-4 h-4 mr-2" />
                分享
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: newsData.content }} />

        {/* Tags */}
        {newsData.tags && newsData.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">相关标签</h3>
            <div className="flex flex-wrap gap-2">
              {newsData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related Actions */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => navigate('/')}
            className="flex-1"
          >
            返回首页
          </Button>
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex-1"
          >
            返回上一页
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;