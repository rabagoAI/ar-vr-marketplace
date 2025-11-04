import { useState } from 'react'
import { AlertCircle, CheckCircle, XCircle, Eye, Trash2 } from 'lucide-react'

export default function AdminPanel() {
  const [experiences, setExperiences] = useState([
    { id: 1, title: 'Astronauta 3D', creator: 'Juan', status: 'pending', createdAt: '2025-01-20' },
    { id: 2, title: 'Casa VR', creator: 'María', status: 'approved', createdAt: '2025-01-19' },
    { id: 3, title: 'Planeta Tierra', creator: 'Carlos', status: 'rejected', createdAt: '2025-01-18' },
  ])

  const handleApprove = (id) => {
    setExperiences(experiences.map(exp =>
      exp.id === id ? { ...exp, status: 'approved' } : exp
    ))
  }

  const handleReject = (id) => {
    setExperiences(experiences.map(exp =>
      exp.id === id ? { ...exp, status: 'rejected' } : exp
    ))
  }

  const handleDelete = (id) => {
    setExperiences(experiences.filter(exp => exp.id !== id))
  }

  const pendingCount = experiences.filter(e => e.status === 'pending').length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Panel de Administración</h1>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pendientes de Revisión</p>
                <p className="text-3xl font-bold text-yellow-600">{pendingCount}</p>
              </div>
              <AlertCircle className="w-12 h-12 text-yellow-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Aprobadas</p>
                <p className="text-3xl font-bold text-green-600">
                  {experiences.filter(e => e.status === 'approved').length}
                </p>
              </div>
              <CheckCircle className="w-12 h-12 text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Rechazadas</p>
                <p className="text-3xl font-bold text-red-600">
                  {experiences.filter(e => e.status === 'rejected').length}
                </p>
              </div>
              <XCircle className="w-12 h-12 text-red-600 opacity-20" />
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="text-left py-4 px-6 font-semibold">Experiencia</th>
                <th className="text-left py-4 px-6 font-semibold">Creador</th>
                <th className="text-left py-4 px-6 font-semibold">Fecha</th>
                <th className="text-left py-4 px-6 font-semibold">Estado</th>
                <th className="text-left py-4 px-6 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {experiences.map((exp) => (
                <tr key={exp.id} className="border-b hover:bg-gray-50">
                  <td className="py-4 px-6 font-semibold">{exp.title}</td>
                  <td className="py-4 px-6">{exp.creator}</td>
                  <td className="py-4 px-6 text-sm text-gray-600">{exp.createdAt}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      exp.status === 'approved' ? 'bg-green-100 text-green-800' :
                      exp.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {exp.status === 'pending' ? 'Pendiente' :
                       exp.status === 'approved' ? 'Aprobada' :
                       'Rechazada'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        <Eye className="w-5 h-5" />
                      </button>
                      {exp.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApprove(exp.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleReject(exp.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => handleDelete(exp.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
