import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-amber-100 text-amber-900 p-4 shadow-lg border-b-2 border-amber-200">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-amber-900">
          8tek Web
        </Link>
        <div className="space-x-6">
          <Link to="/" className="hover:text-amber-600 transition-colors font-medium">
            Home
          </Link>
          <Link to="/projects" className="hover:text-amber-600 transition-colors font-medium">
            Projects
          </Link>
          <Link to="/contact" className="hover:text-amber-600 transition-colors font-medium">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}