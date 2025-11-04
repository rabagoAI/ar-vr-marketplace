import { useState } from 'react'
import { Upload, X, AlertCircle } from 'lucide-react'

export default function UploadForm({ onUploadComplete }) {
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('education')
  const [tags, setTags] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && (droppedFile.name.endsWith('.glb') || droppedFile.name.endsWith('.gltf'))) {
      setFile(droppedFile)
      setError('')
    } else {
      setError('Solo se aceptan archivos .glb o .gltf')
    }
  }

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile && (selectedFile.name.endsWith('.glb') || selectedFile.name.endsWith('.gltf'))) {
      setFile(selectedFile)
      setError('')
    } else {
      setError('Solo se aceptan archivos .glb o .gltf')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!file || !title || !description || !price) {
      setError('Por favor completa todos los campos')
      return
    }

    setLoading(true)
    try {
      // Aquí irá la lógica de upload a Firebase Storage
      console.log('Subiendo:', { file, title, description, price, category, tags })
      
      // Simular envío
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Reset del formulario
      setFile(null)
      setTitle('')
      setDescription('')
      setPrice('')
      setCategory('education')
      setTags('')
      setError('')
      
      if (onUploadComplete) {
        onUploadComplete({ title, description, price, category })
      }
    } catch (err) {
      setError('Error al subir el archivo: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      {/* Zona de drag and drop */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`mb-8 p-8 border-2 border-dashed rounded-lg transition ${
          dragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-gray-50 hover:border-gray-400'
        }`}
      >
        <div className="text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-lg font-semibold text-gray-900 mb-2">
            Arrastra tu archivo aquí
          </p>
          <p className="text-gray-600 mb-4">o</p>
          <label className="inline-block">
            <input
              type="file"
              accept=".glb,.gltf"
              onChange={handleFileSelect}
              className="hidden"
            />
            <span className="px-6 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition inline-block">
              Selecciona un archivo
            </span>
          </label>
          <p className="text-sm text-gray-500 mt-4">Formatos aceptados: .glb, .gltf</p>
        </div>
      </div>

      {/* Archivo seleccionado */}
      {file && (
        <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
          <div>
            <p className="font-semibold text-green-900">{file.name}</p>
            <p className="text-sm text-green-700">
              Tamaño: {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFile(null)}
            className="text-green-600 hover:text-green-800"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Errores */}
      {error && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Formulario */}
      <div className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título de la Experiencia *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej: Astronauta 3D Detallado"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción *
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe tu modelo 3D en detalle..."
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Precio (USD) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">$</span>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="19.99"
                step="0.01"
                min="0"
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoría *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="education">Educación</option>
              <option value="retail">Retail</option>
              <option value="marketing">Marketing</option>
              <option value="entertainment">Entretenimiento</option>
              <option value="other">Otro</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Etiquetas (separadas por comas)
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="3D, modelo, astronauta, espacio"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !file}
          className={`w-full py-3 rounded-lg font-semibold transition ${
            loading || !file
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {loading ? 'Subiendo...' : 'Publicar Experiencia'}
        </button>
      </div>
    </form>
  )
}