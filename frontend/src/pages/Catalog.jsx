import { useState, useEffect } from 'react'
import { Search, Filter } from 'lucide-react'
import CatalogGrid from '../components/CatalogGrid/CatalogGrid'
import { useExperiences } from '../hooks/useExperiences'

export default function Catalog() {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [filteredExperiences, setFilteredExperiences] = useState([])
  const { experiences, loading, error, fetchExperiences } = useExperiences()

  useEffect(() => {
    fetchExperiences()
  }, [])

  useEffect(() => {
    let filtered = experiences

    if (category !== 'all') {
      filtered = filtered.filter(exp => exp.category === category)
    }

    if (searchTerm) {
      filtered = filtered.filter(exp =>
        exp.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredExperiences(filtered)
  }, [experiences, searchTerm, category])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-2">Catálogo de Experiencias</h1>
        <p className="text-gray-600 mb-8">Explora miles de modelos 3D y experiencias AR/VR</p>

        {/* Filtros */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-64">
              <input
                type="text"
                placeholder="Buscar por nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todas las categorías</option>
              <option value="education">Educación</option>
              <option value="retail">Retail</option>
              <option value="marketing">Marketing</option>
              <option value="entertainment">Entretenimiento</option>
            </select>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filtrar
            </button>
          </div>
        </div>

        {/* Resultados */}
        <div className="mb-4 text-gray-600">
          Mostrando {filteredExperiences.length} resultado{filteredExperiences.length !== 1 ? 's' : ''}
        </div>

        {/* Grid */}
        <CatalogGrid 
          experiences={filteredExperiences} 
          loading={loading} 
          error={error} 
        />
      </div>
    </div>
  )
}