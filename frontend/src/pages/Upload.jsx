import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import UploadForm from '../components/Creator/UploadForm'

export default function Upload() {
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState('')

  const handleUploadComplete = (experience) => {
    setSuccessMessage(`¡"${experience.title}" publicado correctamente!`)
    setTimeout(() => {
      navigate('/creator')
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <Link
          to="/creator"
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al panel
        </Link>

        <h1 className="text-4xl font-bold mb-2">Subir Nueva Experiencia</h1>
        <p className="text-gray-600 mb-12">
          Comparte tu modelo 3D con la comunidad y comienza a ganar dinero
        </p>

        {/* Mensaje de éxito */}
        {successMessage && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 font-semibold">{successMessage}</p>
            <p className="text-sm text-green-600">Redirigiendo...</p>
          </div>
        )}

        {/* Formulario */}
        <UploadForm onUploadComplete={handleUploadComplete} />

        {/* Guía de ayuda */}
        <div className="mt-16 bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6">¿Necesitas ayuda?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-2">Formatos soportados</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ .glb (recomendado)</li>
                <li>✓ .gltf</li>
                <li>✗ .obj (próximamente)</li>
                <li>✗ .fbx (próximamente)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Consejos para mejores ventas</h3>
              <ul className="text-gray-600 space-y-2">
                <li>✓ Descripciones detalladas</li>
                <li>✓ Precios competitivos</li>
                <li>✓ Categoría correcta</li>
                <li>✓ Etiquetas relevantes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}