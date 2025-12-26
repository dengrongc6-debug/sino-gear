import React from 'react'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const NewsList = () => {
  const navigate = useNavigate()

  const newsData = [
    {
      id: 1,
      title: "Sino Gear Expands Export Operations to European Markets",
      excerpt: "Leading Chinese vehicle export company Sino Gear announces strategic expansion into European markets with new partnerships and logistics infrastructure.",
      author: "Sarah Chen",
      date: "2025-01-15",
      readTime: "3 min read",
      image: "/sinogear_export_lineup_2025.png",
      category: "Company News"
    },
    {
      id: 2,
      title: "BYD and Sino Gear Partner for Global EV Distribution",
      excerpt: "Major partnership announced between BYD and Sino Gear to distribute electric vehicles across international markets, starting with Southeast Asia.",
      author: "Michael Wang",
      date: "2025-01-12",
      readTime: "4 min read",
      image: "/比亚迪宋plusdmi-白底.png",
      category: "Partnership"
    },
    {
      id: 3,
      title: "Record Breaking Year: Sino Gear Exceeds 5000 Vehicle Export Target",
      excerpt: "Sino Gear celebrates a milestone year with over 5000 vehicles successfully exported to more than 50 countries worldwide.",
      author: "Lisa Zhang",
      date: "2025-01-10",
      readTime: "2 min read",
      image: "/豹5.jpg",
      category: "Achievement"
    },
    {
      id: 4,
      title: "New Electric SUV Models Now Available for Export",
      excerpt: "Latest electric SUV models from top Chinese manufacturers now available through Sino Gear's export program with competitive pricing.",
      author: "David Liu",
      date: "2025-01-08",
      readTime: "5 min read",
      image: "/豹8.jpg",
      category: "Product Launch"
    },
    {
      id: 5,
      title: "Sino Gear Receives Export Excellence Award 2024",
      excerpt: "Recognized for outstanding contribution to Chinese automotive exports, Sino Gear receives prestigious industry award.",
      author: "Emma Wu",
      date: "2025-01-05",
      readTime: "3 min read",
      image: "/捷途山海T2.jpg",
      category: "Awards"
    },
    {
      id: 6,
      title: "Innovation in Vehicle Shipping: New Logistics Solutions",
      excerpt: "Sino Gear introduces innovative shipping solutions to reduce transit times and improve vehicle safety during export.",
      author: "Robert Chen",
      date: "2025-01-03",
      readTime: "4 min read",
      image: "/BZ4X-白底.png",
      category: "Innovation"
    }
  ]

  const handleNewsClick = (newsId: number) => {
    navigate(`/news/${newsId}`)
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      'Company News': 'bg-blue-100 text-blue-800',
      'Partnership': 'bg-green-100 text-green-800',
      'Achievement': 'bg-yellow-100 text-yellow-800',
      'Product Launch': 'bg-purple-100 text-purple-800',
      'Awards': 'bg-red-100 text-red-800',
      'Innovation': 'bg-indigo-100 text-indigo-800'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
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
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-black mb-6">News & Updates</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest news, partnerships, and developments from Sino Gear
          </p>
        </div>

        {/* Featured News */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 lg:p-12">
                <span className="inline-block px-3 py-1 bg-red-600 text-white text-sm font-semibold rounded-full mb-4">
                  Featured
                </span>
                <h2 className="text-3xl font-bold text-white mb-4">
                  {newsData[0].title}
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {newsData[0].excerpt}
                </p>
                <div className="flex items-center text-gray-400 text-sm mb-6">
                  <User size={16} className="mr-2" />
                  <span className="mr-4">{newsData[0].author}</span>
                  <Calendar size={16} className="mr-2" />
                  <span className="mr-4">{newsData[0].date}</span>
                  <Clock size={16} className="mr-2" />
                  <span>{newsData[0].readTime}</span>
                </div>
                <button 
                  onClick={() => handleNewsClick(newsData[0].id)}
                  className="bg-white text-black px-6 py-3 font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors"
                >
                  Read Full Story
                </button>
              </div>
              <div className="h-64 lg:h-auto">
                <img
                  src={newsData[0].image}
                  alt={newsData[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* All News Grid */}
        <div>
          <h2 className="text-3xl font-bold text-black mb-8">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.slice(1).map((news) => (
              <article 
                key={news.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => handleNewsClick(news.id)}
              >
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded ${getCategoryColor(news.category)}`}>
                      {news.category}
                    </span>
                    <span className="text-sm text-gray-500">{news.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3 group-hover:text-gray-700 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {news.excerpt}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <User size={14} className="mr-1" />
                    <span className="mr-3">{news.author}</span>
                    <Calendar size={14} className="mr-1" />
                    <span>{news.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="border border-black text-black px-8 py-3 font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-colors">
            Load More Articles
          </button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-20 bg-black text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest news and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-black focus:outline-none"
            />
            <button className="bg-white text-black px-6 py-3 font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewsList