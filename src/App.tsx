import React from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import LatestNews from './components/LatestNews'
import CarShowcase from './components/CarShowcase'
import RefinementPrograms from './components/RefinementPrograms'
import SupercarsShowcase from './components/SupercarsShowcase'
import Footer from './components/Footer'

const App = () => {
  const navigate = useNavigate()
  
  const navigateToNews = (newsId: string) => {
    navigate(`/news/${newsId}`)
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <LatestNews navigateToNews={navigateToNews} />
      <CarShowcase />
      <RefinementPrograms />
      <SupercarsShowcase />
      <Footer />
    </div>
  )
}

export default App