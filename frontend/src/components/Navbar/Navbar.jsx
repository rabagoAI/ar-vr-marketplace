import { Link } from 'react-router-dom'
import { Menu, Search, ShoppingCart } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function Navbar() {
  const { cartItems } = useCart()
  const cartCount = cartItems.length

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
            <span className="text-xl font-bold text-gray-900">3DXperience</span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 mx-8">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Buscar experiencias..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-4">
            <Link to="/catalog" className="text-gray-700 hover:text-blue-600 font-medium">
              Catálogo
            </Link>
            <Link to="/creator" className="text-gray-700 hover:text-blue-600 font-medium">
              Crear
            </Link>
            
            {/* Carrito */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-blue-600"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/login"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Entrar
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}