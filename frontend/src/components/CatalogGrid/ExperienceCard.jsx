import { Link } from 'react-router-dom'
import { Star, ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'

export default function ExperienceCard({ experience }) {
  const { addToCart } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(experience)
    setIsAdded(true)
    
    // Resetear el estado después de 2 segundos
    setTimeout(() => {
      setIsAdded(false)
    }, 2000)
  }

  return (
    <Link to={`/experience/${experience.id}`} className="block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition transform hover:scale-105">
        {/* Imagen/Thumbnail */}
        <div className="bg-gradient-to-br from-blue-400 to-purple-400 h-48 flex items-center justify-center relative">
          <p className="text-white text-center">Modelo 3D</p>
          <div className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
            ${experience.price}
          </div>
        </div>

        {/* Contenido */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{experience.title}</h3>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(experience.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">({experience.rating})</span>
          </div>

          {/* Categoría */}
          <p className="text-xs text-gray-500 mb-3 capitalize">{experience.category}</p>

          {/* Botón comprar */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-2 rounded-lg transition flex items-center justify-center gap-2 font-semibold ${
              isAdded
                ? 'bg-green-600 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                ¡Añadido!
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Añadir al Carrito
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  )
}