import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import PlaygroundPage from './pages/PlaygroundPage'
import DocsPage from './pages/DocsPage'
import { Routes, Route } from 'react-router-dom'

export default function App() {
  return (
    <div className="dark" dir="rtl" lang="ar">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/playground" element={<PlaygroundPage />} />
        <Route path="/docs" element={<DocsPage />} />
      </Routes>

      <Footer />
    </div>
  )
}