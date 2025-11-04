import { Link } from 'react-router-dom'
import { Zap, Users, TrendingUp } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Experiencias AR/VR en el Marketplace
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Compra y vende modelos 3D interactivos, experiencias de realidad aumentada y virtual.
            </p>
            <div className="flex gap-4">
              <Link
                to="/catalog"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Explorar Catálogo
              </Link>
              <Link
                to="/creator"
                className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Empezar a Vender
              </Link>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center text-white">
              <Zap className="w-16 h-16 mx-auto mb-4" />
              <p className="text-lg">Visualización 3D aquí</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">¿Por qué elegir 3DXperience?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Users className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Comunidad Global</h3>
            <p className="text-gray-600">Conecta con creadores y compradores de todo el mundo</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <TrendingUp className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Monetiza tu Talento</h3>
            <p className="text-gray-600">Gana el 70% de cada venta que hagas</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Zap className="w-12 h-12 text-indigo-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Fácil de Usar</h3>
            <p className="text-gray-600">Sube, vende y gestiona todo desde un panel</p>
          </div>
        </div>
      </section>
    </div>
  )
}