import { Link } from 'react-router-dom'
import { CheckCircle, Download } from 'lucide-react'

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
      <div className="bg-white p-12 rounded-lg shadow-lg text-center max-w-md">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">¡Pago Exitoso!</h1>
        <p className="text-gray-600 mb-8">Tu compra se ha procesado correctamente</p>

        <div className="bg-gray-50 p-4 rounded-lg mb-8">
          <p className="text-sm text-gray-600 mb-2">Número de confirmación:</p>
          <p className="font-mono font-bold">#ORD-2024-{Math.floor(Math.random() * 100000)}</p>
        </div>

        <p className="text-gray-600 mb-8">Pronto recibirás un email con los detalles de tu compra y las instrucciones de descarga</p>

        <div className="space-y-3">
          <Link
            to="/catalog"
            className="block w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Volver al Catálogo
          </Link>
          <Link
            to="/"
            className="block w-full py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
          >
            Ir al Inicio
          </Link>
        </div>
      </div>
    </div>
  )
}