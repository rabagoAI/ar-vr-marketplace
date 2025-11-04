import { useState, useEffect } from 'react'

export function useExperiences() {
  const [experiences, setExperiences] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchExperiences = async (category = null, search = null) => {
    setLoading(true)
    setError(null)
    try {
      // Simulación de datos - Aquí irá la llamada a la API
      const mockData = [
        { id: 1, title: 'Astronauta 3D', category: 'education', price: 19.99, rating: 4.5 },
        { id: 2, title: 'Casa Moderna VR', category: 'retail', price: 29.99, rating: 4.8 },
        { id: 3, title: 'Planeta Tierra 3D', category: 'education', price: 14.99, rating: 4.6 },
      ]
      setExperiences(mockData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { experiences, loading, error, fetchExperiences }
}
