import { useParams } from 'react-router-dom'
import { Star, Download, Share2, Heart } from 'lucide-react'
import ModelPreview from '../components/Viewer3D/ModelPreview'

export default function ExperienceDetail() {
  const { id } = useParams()

  // Datos de ejemplo (después vendrán de la API)
  const experience = {
    id: 1,
    title: 'Modelo 3D Astronauta',
    price: 19.99,
    creator: 'Juan Creator',
    rating: 4.5,
    reviews: 24,
    description: 'Un modelo 3D detallado de un astronauta con traje espacial completo. Perfecto para proyectos educativos, videojuegos o visualización.',
    category: 'education',
    downloadCount: 156,
    modelUrl: 'https://demo.org/models/astronaut.glb', // URL de ejemplo
    tags: ['astronauta', '3D', 'espacio', 'educación'],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Visor 3D */}
          <div>
            <ModelPreview modelUrl={experience.modelUrl} title={experience.title} />
          </div>

          {/* Información */}
          <div>
            <h1 className="text-4xl font-bold mb-4">{experience.title}</h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(experience.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <span className="text-gray-600">({experience.reviews} reseñas)</span>
            </div>

            {/* Precio */}
            <div className="mb-6">
              <p className="text-4xl font-bold text-blue-600 mb-2">${experience.price}</p>
              <p className="text-gray-600">Creador: <span className="font-semibold">{experience.creator}</span></p>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4 mb-8">
              <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
                Comprar Ahora
              </button>
              <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-gray-400 transition">
                <Heart className="w-6 h-6" />
              </button>
              <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-gray-400 transition">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Descripción */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">Descripción</h2>
              <p className="text-gray-600 leading-relaxed">{experience.description}</p>
            </div>

            {/* Tags */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Etiquetas</h3>
              <div className="flex flex-wrap gap-2">
                {experience.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Estadísticas */}
            <div className="bg-gray-100 p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <Download className="w-5 h-5 text-gray-600" />
                <span className="text-gray-600">{experience.downloadCount} descargas</span>
              </div>
              <p className="text-sm text-gray-500">
                Categoría: <span className="font-semibold capitalize">{experience.category}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Reseñas</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold">María González</p>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600">Excelente modelo, muy detallado y fácil de importar. Perfectamente indexado.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}