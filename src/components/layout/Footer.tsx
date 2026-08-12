import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          {/* Logo & Tagline */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="font-bold text-2xl tracking-tight text-gray-900 inline-block mb-1">
              Fixture<span className="text-blue-600">Studio</span>
            </Link>
            <p className="text-xs font-bold tracking-wider uppercase mb-5">
              <span className="text-blue-600">Fix</span>
              <span className="text-gray-500">ing Your Struc</span>
              <span className="text-purple-600">ture</span>
            </p>
            <p className="text-gray-600 text-lg max-w-sm">
              Start small. Scale smart. Zero manual chaos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-gray-900 transition-colors">Services & Systems</Link></li>
              <li><Link to="/work" className="text-gray-600 hover:text-gray-900 transition-colors">Work</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-gray-900 transition-colors">About</Link></li>
              <li>
                <a href="https://app.yourdomain.com/login" className="text-gray-600 hover:text-gray-900 transition-colors flex items-center">
                  Log In <ArrowUpRight className="ml-1 w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem Pathways */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 tracking-wide text-sm uppercase">Ecosystem Pathways</h3>
            <ul className="space-y-3">
              <li><Link to="/financial-app" className="text-gray-600 hover:text-gray-900 transition-colors">Finance App (7-Day Trial)</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-gray-900 transition-colors">Customized Systems</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-gray-900 transition-colors">Custom Web Apps & ERPs</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} FixtureStudio. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link to="#" className="text-gray-500 hover:text-gray-900">Privacy Policy</Link>
            <Link to="#" className="text-gray-500 hover:text-gray-900">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
