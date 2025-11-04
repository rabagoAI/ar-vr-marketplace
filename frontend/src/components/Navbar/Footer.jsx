import { Facebook, Twitter, Instagram, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Sobre nosotros */}
          <div>
            <h3 className="text-white font-bold mb-4">3DXperience</h3>
            <p className="text-sm">
              Marketplace líder en experiencias AR/VR y modelos 3D de alta calidad
            </p>
          </div>

          {/* Productos */}
          <div>
            <h4 className="text-white font-bold mb-4">Productos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/catalog" className="hover:text-white">Catálogo</Link></li>
              <li><Link to="/creator" className="hover:text-white">Para Creadores</Link></li>
              <li><Link to="/" className="hover:text-white">Inicio</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Términos de Servicio</a></li>
              <li><a href="#" className="hover:text-white">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white">Contacto</a></li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div>
            <h4 className="text-white font-bold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm">
          <p>&copy; 2025 3DXperience. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
