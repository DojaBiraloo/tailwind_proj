import React from 'react'
import NavBar from './components/NavBar.jsx'
import Hero from './components/Hero.jsx'
import Analytics from './components/Analytics.jsx'
import NewsLetter from './components/NewsLetter.jsx'
import Cards from './components/Cards.jsx'
import Footer from './components/Footer.jsx'

const App = () => {
  return (
    <div>
      <NavBar />
      <main className="flex-grow">
        <Hero />
        <Analytics />
        <NewsLetter />
        <Cards />
      </main>
      <Footer />
    </div>
  )
}

export default App
