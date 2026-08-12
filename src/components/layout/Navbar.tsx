import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const scrollToForm = () => {
    const form = document.getElementById('inquiry-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-bold text-2xl tracking-tight text-gray-900">
              Fixture<span className="text-blue-600">Studio</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Home</Link>
            <a href="/#pathways" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">The 3 Pathways</a>
            <Link to="/financial-app" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Finance App (₦5k)</Link>
            <Link to="/services" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Custom Solutions</Link>
            <Link to="/work" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">Work</Link>
            <Link to="/about" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">About</Link>
            
            <div className="h-6 w-px bg-gray-200"></div>

            <a href="https://app.yourdomain.com/login" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Log In <ArrowUpRight className="ml-1 w-4 h-4" />
            </a>
            <button 
              onClick={scrollToForm}
              className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-full font-medium transition-colors"
            >
              Book System Inquiry
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
