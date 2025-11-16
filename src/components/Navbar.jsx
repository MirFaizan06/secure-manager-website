import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-2xl font-bold text-white">
            🔐 VaultKeeper
          </Link>
          <div className="flex space-x-8">
            <Link to="/" className="text-gray-300 hover:text-white px-3 py-2">Home</Link>
            <Link to="/downloads" className="text-gray-300 hover:text-white px-3 py-2">Downloads</Link>
            <Link to="/contact" className="text-gray-300 hover:text-white px-3 py-2">Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
