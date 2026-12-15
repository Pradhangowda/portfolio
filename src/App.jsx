import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import CaseStudies from './components/CaseStudies'
import Skills from './components/Skills'
import GetInTouch from './components/GetInTouch'
import BackToTop from './components/BackToTop'
import ProjectDetail from './components/ProjectDetail'

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutMe />
      <CaseStudies />
      <Skills />
      <GetInTouch />
      <BackToTop />
    </>
  )
}

function NotFound() {
  return (
    <div className="not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="not-found-link">Back to Home</Link>
    </div>
  )
}

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
