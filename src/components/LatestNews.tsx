import React from 'react'
import { useNavigate } from 'react-router-dom'

interface LatestNewsProps {
  navigateToNews?: (newsId: string) => void
}

const LatestNews: React.FC<LatestNewsProps> = ({ navigateToNews }) => {
  const navigate = useNavigate()
  
  const handleNewsClick = (newsId: string) => {
    if (navigateToNews) {
      navigateToNews(newsId)
    } else {
      navigate(`/news/${newsId}`)
    }
  }
  const newsItems = [
    {
      id: "1",
      title: "SinoGear Adds Toyota bZ4X and Geely Coolray to Export Lineup",
      date: "August 2025",
      description: "Exciting expansion of our export catalog with two highly anticipated models from leading manufacturers.",
      image: "/sinogear_export_lineup_2025.png"
    },
    {
      id: "5",
      title: "BYD Song PLUS DM-i 2025 Review: The Benchmark of Plug-in Hybrid SUVs",
      date: "September 2024",
      description: "Comprehensive review of BYD's flagship plug-in hybrid SUV with impressive range, intelligent driving features, and spacious comfort.",
      image: "/song-plus-dmi.jpg"
    },
    {
      id: "tank-700-launch",
      title: "Tank 700 Hi4-T Grand Launch: Opening a New Era of Luxury Off-Roading",
      date: "March 15, 2024",
      description: "Tank 700 Hi4-T officially launched today, as another masterpiece from China's luxury off-road brand, redefining the luxury off-road SUV standards with its excellent performance and luxurious configuration.",
      image: "/tank-400.jpg"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-black mb-2">LATEST NEWS</h2>
        </div>
        
        {/* News Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {newsItems.map((item) => (
            <div 
              key={item.id} 
              className="group cursor-pointer"
              onClick={() => handleNewsClick(item.id)}
            >
              <div className="block">
                <div className="mb-4 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-black uppercase leading-tight group-hover:text-gray-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.date}</p>
                </div>
                <div className="mt-3">
                  <span className="text-sm text-black font-medium flex items-center group-hover:text-gray-700 transition-colors">
                    Read more →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Unified CTA Button */}
        <div className="text-center mb-16">
          <button 
            className="bg-black text-white px-8 py-3 font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
            onClick={() => navigate('/news')}
          >
            DISCOVER MORE
          </button>
        </div>
      </div>
      
      {/* Video Section */}
      <div className="w-full">
          <div className="aspect-video bg-gray-900 overflow-hidden relative w-full">
            {/* Text Overlay */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-white z-10">
              <h3 className="text-4xl md:text-5xl font-bold mb-4 text-center">SINO GEAR TRADE CENTER</h3>
              <button 
                onClick={() => navigate('/vehicle/tank-700')}
                className="bg-white text-black px-8 py-3 font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors"
              >
                TANK 700
              </button>
            </div>
            {/* Video */}
            <video
              src="/坦克700.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover absolute inset-0"
              title="Tank 700 Showcase Video"
              onError={(e) => {
                console.error('Video loading error:', e);
                const target = e.target as HTMLVideoElement;
                if (target) {
                  target.style.display = 'none';
                }
              }}
            >
              Your browser does not support video playback.
            </video>
          </div>
        </div>
    </section>
  )
}

export default LatestNews