import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import RegisterForm from '../components/Auth/RegisterForm'

export default function Register() {
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState('')

  const handleRegister = async (formData) => {
    // Aquí irá la lógica de Firebase Auth
    console.log('Registrando:', formData)
    
    // Simular registro
    setSuccessMessage('¡Registro exitoso! Redirigiendo...')
    setTimeout(() => {
      navigate('/login')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2 text-center">Crear Cuenta</h1>
        <p className="text-gray-600 text-center mb-8">Únete a nuestra comunidad de creadores 3D</p>

        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 font-semibold">{successMessage}</p>
          </div>
        )}

        <RegisterForm onSubmit={handleRegister} />

        <p className="text-center mt-6 text-gray-600">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  )
}