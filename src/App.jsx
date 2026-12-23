import { useEffect } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Blog from './pages/Blog'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'

// Start each page at the top
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// On a page refresh (first load), always open the Home page
function HomeOnRefresh() {
  const navigate = useNavigate()
  useEffect(() => {
    if (window.location.pathname !== '/') navigate('/', { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}

function App() {
  return (
    <div className="page">
      <HomeOnRefresh />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <CartDrawer />
    </div>
  )
}

export default App
