import { Wrench, Settings, Boxes, Users, Zap, ArrowDown } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ServicesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const scrollToForm = () => {
    const form = document.getElementById('airtable-inquiry-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-8">
          <span>OPTION B</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-8 max-w-4xl mx-auto leading-tight">
          Tailored Airtable Frameworks
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Structured Airtable systems tailored specifically to match your team's exact workflow—without the heavy cost of custom software development.
        </p>
        <button onClick={scrollToForm} className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium text-lg transition-all shadow-lg hover:shadow-xl">
          Request Tailored Airtable Setup <ArrowDown className="w-5 h-5" />
        </button>
      </section>

      {/* Solutions overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Types of Tailored Systems We Architect</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <div className="flex-shrink-0">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Custom HR & Team Trackers</h3>
                <p className="text-gray-600 leading-relaxed">Employee databases, performance reviews, recruitment pipelines, and onboarding hubs.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <div className="flex-shrink-0">
                <Boxes className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Inventory & Stock Management</h3>
                <p className="text-gray-600 leading-relaxed">Real-time stock tracking, multi-location logging, batch tracking, and reorder alerts.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <div className="flex-shrink-0">
                <Settings className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Client & Student Portals</h3>
                <p className="text-gray-600 leading-relaxed">Secure spaces where clients monitor project status, view deliverables, and share documents.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <div className="flex-shrink-0">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Workflow Automations</h3>
                <p className="text-gray-600 leading-relaxed">Connect your existing tools so data moves automatically without manual data entry.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="airtable-inquiry-form" className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Request Your Tailored Airtable Setup</h2>
              <p className="text-lg text-gray-600">Tell us about your team and operational needs, and we'll map out the best Airtable solution for your budget.</p>
            </div>
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" id="fullName" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">Business Name & Industry</label>
                  <input type="text" id="businessName" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-gray-400" placeholder="e.g., Apex Logistics / Retail" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email / WhatsApp Number</label>
                  <input type="text" id="email" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="teamSize" className="block text-sm font-medium text-gray-700 mb-2">Team Size</label>
                  <select id="teamSize" defaultValue="" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white">
                    <option value="" disabled>Select size...</option>
                    <option value="1-5">1–5</option>
                    <option value="6-20">6–20</option>
                    <option value="21-50">21–50</option>
                    <option value="50+">50+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">What type of tailored system do you need?</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['HR & Staff Management', 'Inventory & Stock Tracking', 'Client / Student Portal', 'Sales & CRM Pipeline', 'Custom ERP / Multi-Department Software', 'Automated Workflows'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                      <span className="text-gray-700 font-medium text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="processDescription" className="block text-sm font-medium text-gray-700 mb-2">Describe your current manual process and what isn't working:</label>
                <textarea id="processDescription" rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium text-lg transition-colors mt-4">
                Submit Inquiry for Airtable Setup
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
